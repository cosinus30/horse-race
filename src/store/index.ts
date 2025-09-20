import type { ActionContext, ActionTree, GetterTree, MutationTree } from 'vuex'
import { createStore } from 'vuex'

export interface Horse {
  id: number
  color: string
  condition: number
  name: string
  position?: number // For animation
  raceTime?: number
}

export interface RoundInfo {
  round: number
  distance: number
}

export interface RaceState {
  allHorses: Horse[]
  currentRound: number
  gameStarted: boolean
  selectedHorses: Horse[]
  raceResults: Horse[]
  roundResults: Horse[][]
  isRacing: boolean
  raceProgress: number
  rounds: RoundInfo[]
  raceSpeed: 0.5 | 1.0 | 1.5 | 2.0;
}

const horseColors = [
  '#FF0000', '#FF8C00', '#FFD700', '#ADFF2F', '#32CD32',
  '#00CED1', '#1E90FF', '#4169E1', '#8A2BE2', '#FF1493',
  '#FF69B4', '#DC143C', '#B22222', '#CD853F', '#DAA520',
  '#9ACD32', '#20B2AA', '#4682B4', '#6A5ACD', '#C71585'
] as const;

const generateHorses = (): Horse[] => {
  return horseColors.map((color, index) => ({
    id: index + 1,
    color,
    condition: Math.floor(Math.random() * 100) + 1,
    name: `Horse ${index + 1}`,
    position: 0
  }))
}

const store = createStore<RaceState>({
  state: {
    allHorses: generateHorses(),
    currentRound: 0,
    gameStarted: false,
    selectedHorses: [],
    raceResults: [],
    roundResults: [],
    isRacing: false,
    raceProgress: 0,
    rounds: [
      { round: 1, distance: 1200 },
      { round: 2, distance: 1400 },
      { round: 3, distance: 1600 },
      { round: 4, distance: 1800 },
      { round: 5, distance: 2000 },
      { round: 6, distance: 2200 }
    ],
    raceSpeed: 0.5,
  },

  getters: {
    currentRoundInfo: (state: RaceState) => {
      if (state.currentRound === 0) return null
      return state.rounds[state.currentRound - 1]
    }
  } as GetterTree<RaceState, RaceState>,

  mutations: {
    START_GAME(state: RaceState) {
      state.gameStarted = true
      state.currentRound = 1
      state.raceResults = []
      state.roundResults = []
      state.raceProgress = 0
    },

    SELECT_HORSES(state: RaceState, horses: Horse[]) {
      state.selectedHorses = horses.map(horse => ({ ...horse, position: 0 }))
    },

    START_RACE(state: RaceState) {
      state.isRacing = true
      state.raceProgress = 0
      state.raceResults = []
    },

    UPDATE_RACE_PROGRESS(state: RaceState, progress: number) {
      state.raceProgress = progress
    },

    UPDATE_HORSE_POSITIONS(state: RaceState, positions: { [key: number]: number }) {
      state.selectedHorses.forEach((horse: Horse) => {
        if (positions[horse.id] !== undefined) {
          horse.position = positions[horse.id]
        }
      })
    },

    FINISH_RACE(state: RaceState, results: Horse[]) {
      state.isRacing = false
      state.raceResults = results
      state.roundResults[state.currentRound - 1] = [...results]
      state.raceProgress = 100
    },

    NEXT_ROUND(state: RaceState) {
      if (state.currentRound < 6) {
        state.currentRound++
        state.raceResults = []
        state.raceProgress = 0
      }
    },

    RESET_GAME(state: RaceState) {
      state.gameStarted = false
      state.currentRound = 0
      state.selectedHorses = []
      state.raceResults = []
      state.roundResults = []
      state.isRacing = false
      state.raceProgress = 0

      state.allHorses.forEach((horse: Horse) => {
        horse.condition = Math.floor(Math.random() * 100) + 1
        horse.position = 0
      })
    },

    SET_RACE_SPEED(state: RaceState, speed: 0.5 | 1.0 | 1.5 | 2.0) {
      state.raceSpeed = speed
    }
  } as MutationTree<RaceState>,

  actions: {
    startGame({ commit, dispatch }: ActionContext<RaceState, RaceState>) {
      commit('START_GAME')
      dispatch('selectRandomHorses')
    },

    selectRandomHorses({ commit, state }: ActionContext<RaceState, RaceState>) {
      const shuffled = [...state.allHorses].sort(() => Math.random() - 0.5)
      const selected = shuffled.slice(0, 10)
      commit('SELECT_HORSES', selected)
    },

    async simulateRace({ commit, state, getters }: ActionContext<RaceState, RaceState>) {
      if (!getters.currentRoundInfo) return

      commit('START_RACE')

      const distance = (getters.currentRoundInfo as { distance: number }).distance
      const raceDuration = 3000
      const updateInterval = 50
      const totalUpdates = raceDuration / updateInterval

      const horsesWithTimes = state.selectedHorses.map((horse: Horse) => ({
        ...horse,
        raceTime: calculateRaceTime(horse.condition, distance),
        finalPosition: 0
      }))

      const sortedByTime = [...horsesWithTimes].sort((a, b) => a.raceTime - b.raceTime)
      sortedByTime.forEach((horse, index) => {
        horse.finalPosition = index
      })

      for (let update = 0; update <= totalUpdates; update++) {
        const progress = update / totalUpdates
        const positions: { [key: number]: number } = {}

        horsesWithTimes.forEach((horse: Horse & { raceTime: number; finalPosition: number }) => {
          const conditionFactor = horse.condition / 100 // 0.01 to 1.0
          const baseSpeed = 0.5 + (conditionFactor * 0.5) // Speed between 0.5 and 1.0

          const randomVariation = (Math.random() - 0.5) * 3 * (1 - progress) // Max 1.5% variation

          const conditionBasedProgress = Math.pow(progress, 2 - conditionFactor) * 100 * baseSpeed

          const finalPosition = Math.min(100, Math.max(0, conditionBasedProgress + randomVariation))

          if (progress > 0.9) {
            const finishOrder = sortedByTime.findIndex(h => h.id === horse.id)
            const finishBoost = (progress - 0.9) * 10 * (100 - finishOrder * 2)
            positions[horse.id] = Math.min(100, finalPosition + finishBoost)
          } else {
            positions[horse.id] = finalPosition
          }
        })

        commit('UPDATE_RACE_PROGRESS', progress * 100)
        commit('UPDATE_HORSE_POSITIONS', positions)

        await new Promise(resolve => setTimeout(resolve, updateInterval))
      }

      const finalPositions: { [key: number]: number } = {}
      horsesWithTimes.forEach((horse: Horse & { raceTime: number; finalPosition: number }) => {
        finalPositions[horse.id] = 100
      })
      commit('UPDATE_HORSE_POSITIONS', finalPositions)

        const results = sortedByTime.map(horse => ({
          ...horse,
          position: 100
        }))

        commit('FINISH_RACE', results)

        // Auto-advance to next round after a short delay
        if (state.currentRound < 6) {
          setTimeout(() => {
            commit('NEXT_ROUND')
          }, 2000) // Wait 2 seconds before advancing to next round
        }
    },

    nextRound({ commit, dispatch, state }: ActionContext<RaceState, RaceState>) {
      if (state.currentRound < 6) {
        commit('NEXT_ROUND')
        dispatch('selectRandomHorses')
      }
    },

    resetGame({ commit }: ActionContext<RaceState, RaceState>) {
      commit('RESET_GAME')
    },

    setRaceSpeed({ commit }: ActionContext<RaceState, RaceState>, speed: 0.5 | 1.0 | 1.5 | 2.0) {
      commit('SET_RACE_SPEED', speed)
    }
  } as ActionTree<RaceState, RaceState>
})

function calculateRaceTime(condition: number, distance: number): number {
  const baseTimePerMeter = 0.1
  const conditionFactor = (101 - condition) / 100
  const randomFactor = 0.8 + Math.random() * 0.4

  return distance * baseTimePerMeter * conditionFactor * randomFactor
}

export default store
