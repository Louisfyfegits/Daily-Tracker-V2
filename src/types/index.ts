
export interface Tab {
  readonly id: string
  name: string
  color: string      // hex value, used for the dot + widget accents
  order: number       // controls left-to-right position in the tab bar
  widgetOrder: string[] // widget ids, in display order, for this tab
}

export interface Day { 
readonly id: string  // unique id for this day
date: string  //day 
tasks: Task[] // holds tasks
habitCompletions: Habit[]  //holds habits
metricEntries: MetricEntry[] //holds values of what was done that day - milestones
} 

//Definition of a Task
export interface Task {
  readonly id: string
  name: string
  completed: boolean
  tabId: string | null   // null = home tab 
}
//create task factory
export function createTask(name: string, tabId: string | null = null): Task {
  return {
    id: crypto.randomUUID(),//unique id for this task
    name, //from parameter
    completed: false, //cant create a completed task
    tabId, //null or from parameter
  }
}

// Definition of a habit
export interface Habit {
  readonly id: string
  name: string
  completed: boolean
  widgetId: string //id to the speific widget its from
}

// One day's logged value for a given metric
export interface MetricEntry {
  readonly id: string
  name: string
  value: number
  widgetId: string //id to the speific widget its from
}

export type WidgetType =
  | 'tabTaskCreator' //Creates a task for a specific tab - should use a selector to choose task type (urgent, due, permanent))
  | 'habits'
  | 'milestones'
  | 'skillTracker'
  | 'timers'
  | 'timetable'
  | 'journal'
  
export interface Widget {
  readonly id: string
  tabId: string
  title: string   // user-editable header, e.g. "Morning Habits"
  widgetType: WidgetType
}

export interface RoadmapGoal {
  id: string
  name: string       // e.g. "Run a marathon"
  targetDate: string  // Estimated completion date.
}
 
export interface UserPreferences {
  theme: 'light' | 'dark'
  appColor: string        // hex, colors the hand-drawn squiggly lines
  editButtonVisible: boolean
  skipHomeScreen: boolean
}
 