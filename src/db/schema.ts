import {
  pgTable,
  varchar,
  timestamp,
  serial,
  text,
  boolean,
  integer,
  real,
  index,
  unique,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// Users table - stores Clerk user IDs
export const users = pgTable("users", {
  clerkUserId: varchar("clerk_user_id", { length: 255 }).primaryKey(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Exercises table - system exercises (userId null) + user custom exercises
export const exercises = pgTable(
  "exercises",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    category: varchar("category", { length: 100 }), // chest, legs, back, shoulders, arms
    userId: varchar("user_id", { length: 255 }).references(() => users.clerkUserId, {
      onDelete: "cascade",
    }),
    isCustom: boolean("is_custom").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    userIdIdx: index("exercises_user_id_idx").on(table.userId),
    // Prevent duplicate exercise names per user (system exercises have userId = null)
    uniqueNamePerUser: unique("exercises_name_user_id_unique").on(table.name, table.userId),
  })
);

// Workout templates table - system templates + user custom templates
export const workoutTemplates = pgTable(
  "workout_templates",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    userId: varchar("user_id", { length: 255 }).references(() => users.clerkUserId, {
      onDelete: "cascade",
    }),
    isCustom: boolean("is_custom").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    userIdIdx: index("workout_templates_user_id_idx").on(table.userId),
    // Prevent duplicate template names per user
    uniqueNamePerUser: unique("workout_templates_name_user_id_unique").on(
      table.name,
      table.userId
    ),
  })
);

// Template exercises table - defines exercises in a template with target sets/reps
export const templateExercises = pgTable(
  "template_exercises",
  {
    id: serial("id").primaryKey(),
    templateId: integer("template_id")
      .notNull()
      .references(() => workoutTemplates.id, { onDelete: "cascade" }),
    exerciseId: integer("exercise_id")
      .notNull()
      .references(() => exercises.id, { onDelete: "restrict" }),
    order: integer("order").notNull(), // order in the template
    targetSets: integer("target_sets"),
    targetReps: integer("target_reps"),
    targetWeight: real("target_weight"), // optional target weight
    notes: text("notes"),
  },
  (table) => ({
    templateIdIdx: index("template_exercises_template_id_idx").on(table.templateId),
    exerciseIdIdx: index("template_exercises_exercise_id_idx").on(table.exerciseId),
  })
);

// Workouts table - actual workout sessions (can be from template or free-form)
export const workouts = pgTable(
  "workouts",
  {
    id: serial("id").primaryKey(),
    userId: varchar("user_id", { length: 255 })
      .notNull()
      .references(() => users.clerkUserId, { onDelete: "cascade" }),
    templateId: integer("template_id").references(() => workoutTemplates.id, {
      onDelete: "set null",
    }), // null if free-form workout
    name: varchar("name", { length: 255 }).notNull(),
    date: timestamp("date").defaultNow().notNull(),
    notes: text("notes"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    // Composite index for querying user's workout history
    userIdDateIdx: index("workouts_user_id_date_idx").on(table.userId, table.date),
    templateIdIdx: index("workouts_template_id_idx").on(table.templateId),
  })
);

// Workout exercises table - exercises performed in a specific workout
export const workoutExercises = pgTable(
  "workout_exercises",
  {
    id: serial("id").primaryKey(),
    workoutId: integer("workout_id")
      .notNull()
      .references(() => workouts.id, { onDelete: "cascade" }),
    exerciseId: integer("exercise_id")
      .notNull()
      .references(() => exercises.id, { onDelete: "restrict" }),
    order: integer("order").notNull(), // order in the workout
    notes: text("notes"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    workoutIdIdx: index("workout_exercises_workout_id_idx").on(table.workoutId),
    exerciseIdIdx: index("workout_exercises_exercise_id_idx").on(table.exerciseId),
  })
);

// Sets table - individual sets for each exercise in a workout
export const sets = pgTable(
  "sets",
  {
    id: serial("id").primaryKey(),
    workoutExerciseId: integer("workout_exercise_id")
      .notNull()
      .references(() => workoutExercises.id, { onDelete: "cascade" }),
    setNumber: integer("set_number").notNull(), // 1, 2, 3, etc.
    weight: real("weight").notNull(), // in kg or lbs
    reps: integer("reps").notNull(),
    restTime: integer("rest_time"), // rest time in seconds
    completed: boolean("completed").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    workoutExerciseIdIdx: index("sets_workout_exercise_id_idx").on(table.workoutExerciseId),
  })
);

// Relations for Drizzle query API
export const usersRelations = relations(users, ({ many }) => ({
  workouts: many(workouts),
  customExercises: many(exercises),
  customTemplates: many(workoutTemplates),
}));

export const exercisesRelations = relations(exercises, ({ one, many }) => ({
  user: one(users, {
    fields: [exercises.userId],
    references: [users.clerkUserId],
  }),
  workoutExercises: many(workoutExercises),
  templateExercises: many(templateExercises),
}));

export const workoutTemplatesRelations = relations(workoutTemplates, ({ one, many }) => ({
  user: one(users, {
    fields: [workoutTemplates.userId],
    references: [users.clerkUserId],
  }),
  templateExercises: many(templateExercises),
  workouts: many(workouts),
}));

export const templateExercisesRelations = relations(templateExercises, ({ one }) => ({
  template: one(workoutTemplates, {
    fields: [templateExercises.templateId],
    references: [workoutTemplates.id],
  }),
  exercise: one(exercises, {
    fields: [templateExercises.exerciseId],
    references: [exercises.id],
  }),
}));

export const workoutsRelations = relations(workouts, ({ one, many }) => ({
  user: one(users, {
    fields: [workouts.userId],
    references: [users.clerkUserId],
  }),
  template: one(workoutTemplates, {
    fields: [workouts.templateId],
    references: [workoutTemplates.id],
  }),
  workoutExercises: many(workoutExercises),
}));

export const workoutExercisesRelations = relations(workoutExercises, ({ one, many }) => ({
  workout: one(workouts, {
    fields: [workoutExercises.workoutId],
    references: [workouts.id],
  }),
  exercise: one(exercises, {
    fields: [workoutExercises.exerciseId],
    references: [exercises.id],
  }),
  sets: many(sets),
}));

export const setsRelations = relations(sets, ({ one }) => ({
  workoutExercise: one(workoutExercises, {
    fields: [sets.workoutExerciseId],
    references: [workoutExercises.id],
  }),
}));
