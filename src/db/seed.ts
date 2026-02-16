import "dotenv/config";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import {
  exercises,
  workoutTemplates,
  templateExercises,
} from "./schema";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle({ client: sql });

async function seed() {
  console.log("🌱 Seeding database...");

  // Insert system exercises (userId = null, isCustom = false)
  console.log("📝 Inserting system exercises...");

  const systemExercises = await db
    .insert(exercises)
    .values([
      // Chest exercises
      { name: "Bench Press", description: "Barbell bench press", category: "chest", userId: null, isCustom: false },
      { name: "Incline Bench Press", description: "Barbell incline bench press", category: "chest", userId: null, isCustom: false },
      { name: "Dumbbell Press", description: "Flat dumbbell press", category: "chest", userId: null, isCustom: false },
      { name: "Incline Dumbbell Press", description: "Incline dumbbell press", category: "chest", userId: null, isCustom: false },
      { name: "Dumbbell Flyes", description: "Flat dumbbell flyes", category: "chest", userId: null, isCustom: false },
      { name: "Push-ups", description: "Standard push-ups", category: "chest", userId: null, isCustom: false },
      { name: "Cable Flyes", description: "Cable crossover flyes", category: "chest", userId: null, isCustom: false },

      // Leg exercises
      { name: "Squat", description: "Barbell back squat", category: "legs", userId: null, isCustom: false },
      { name: "Front Squat", description: "Barbell front squat", category: "legs", userId: null, isCustom: false },
      { name: "Deadlift", description: "Conventional deadlift", category: "legs", userId: null, isCustom: false },
      { name: "Romanian Deadlift", description: "Romanian deadlift (RDL)", category: "legs", userId: null, isCustom: false },
      { name: "Leg Press", description: "Machine leg press", category: "legs", userId: null, isCustom: false },
      { name: "Lunges", description: "Walking or stationary lunges", category: "legs", userId: null, isCustom: false },
      { name: "Bulgarian Split Squat", description: "Rear-foot elevated split squat", category: "legs", userId: null, isCustom: false },
      { name: "Leg Curl", description: "Hamstring curl machine", category: "legs", userId: null, isCustom: false },
      { name: "Leg Extension", description: "Quad extension machine", category: "legs", userId: null, isCustom: false },
      { name: "Calf Raise", description: "Standing or seated calf raises", category: "legs", userId: null, isCustom: false },

      // Back exercises
      { name: "Barbell Row", description: "Bent-over barbell row", category: "back", userId: null, isCustom: false },
      { name: "Dumbbell Row", description: "One-arm dumbbell row", category: "back", userId: null, isCustom: false },
      { name: "Pull-ups", description: "Pull-ups or chin-ups", category: "back", userId: null, isCustom: false },
      { name: "Lat Pulldown", description: "Lat pulldown machine", category: "back", userId: null, isCustom: false },
      { name: "Seated Cable Row", description: "Seated cable row", category: "back", userId: null, isCustom: false },
      { name: "T-Bar Row", description: "T-bar row", category: "back", userId: null, isCustom: false },
      { name: "Face Pulls", description: "Cable face pulls", category: "back", userId: null, isCustom: false },

      // Shoulder exercises
      { name: "Overhead Press", description: "Standing barbell overhead press", category: "shoulders", userId: null, isCustom: false },
      { name: "Dumbbell Shoulder Press", description: "Seated dumbbell shoulder press", category: "shoulders", userId: null, isCustom: false },
      { name: "Lateral Raises", description: "Dumbbell lateral raises", category: "shoulders", userId: null, isCustom: false },
      { name: "Front Raises", description: "Dumbbell or barbell front raises", category: "shoulders", userId: null, isCustom: false },
      { name: "Rear Delt Flyes", description: "Dumbbell rear delt flyes", category: "shoulders", userId: null, isCustom: false },
      { name: "Arnold Press", description: "Arnold dumbbell press", category: "shoulders", userId: null, isCustom: false },

      // Arm exercises
      { name: "Barbell Curl", description: "Standing barbell bicep curl", category: "arms", userId: null, isCustom: false },
      { name: "Dumbbell Curl", description: "Alternating dumbbell curls", category: "arms", userId: null, isCustom: false },
      { name: "Hammer Curl", description: "Dumbbell hammer curls", category: "arms", userId: null, isCustom: false },
      { name: "Tricep Pushdown", description: "Cable tricep pushdown", category: "arms", userId: null, isCustom: false },
      { name: "Overhead Tricep Extension", description: "Dumbbell overhead tricep extension", category: "arms", userId: null, isCustom: false },
      { name: "Skull Crushers", description: "Lying tricep extensions", category: "arms", userId: null, isCustom: false },
      { name: "Dips", description: "Parallel bar dips", category: "arms", userId: null, isCustom: false },
      { name: "Preacher Curl", description: "Preacher curl machine or bench", category: "arms", userId: null, isCustom: false },
    ])
    .returning();

  console.log(`✅ Inserted ${systemExercises.length} system exercises`);

  // Create a map of exercise names to IDs for easier template creation
  const exerciseMap = new Map(systemExercises.map((ex) => [ex.name, ex.id]));

  // Insert system templates (userId = null, isCustom = false)
  console.log("📋 Inserting system templates...");

  const chestDayTemplate = await db
    .insert(workoutTemplates)
    .values({
      name: "Chest Day",
      description: "Complete chest workout with compound and isolation exercises",
      userId: null,
      isCustom: false,
    })
    .returning();

  const legDayTemplate = await db
    .insert(workoutTemplates)
    .values({
      name: "Leg Day",
      description: "Comprehensive leg workout targeting quads, hamstrings, and glutes",
      userId: null,
      isCustom: false,
    })
    .returning();

  const backDayTemplate = await db
    .insert(workoutTemplates)
    .values({
      name: "Back Day",
      description: "Full back workout with pulling movements",
      userId: null,
      isCustom: false,
    })
    .returning();

  const fullBodyTemplate = await db
    .insert(workoutTemplates)
    .values({
      name: "Full Body",
      description: "Balanced full body workout hitting all major muscle groups",
      userId: null,
      isCustom: false,
    })
    .returning();

  console.log("✅ Inserted 4 system templates");

  // Insert template exercises for each template
  console.log("🔗 Linking exercises to templates...");

  // Chest Day template exercises
  await db.insert(templateExercises).values([
    {
      templateId: chestDayTemplate[0].id,
      exerciseId: exerciseMap.get("Bench Press")!,
      order: 1,
      targetSets: 4,
      targetReps: 6,
      notes: "Main compound movement",
    },
    {
      templateId: chestDayTemplate[0].id,
      exerciseId: exerciseMap.get("Incline Dumbbell Press")!,
      order: 2,
      targetSets: 3,
      targetReps: 10,
      notes: "Upper chest focus",
    },
    {
      templateId: chestDayTemplate[0].id,
      exerciseId: exerciseMap.get("Cable Flyes")!,
      order: 3,
      targetSets: 3,
      targetReps: 12,
      notes: "Isolation movement",
    },
    {
      templateId: chestDayTemplate[0].id,
      exerciseId: exerciseMap.get("Push-ups")!,
      order: 4,
      targetSets: 3,
      targetReps: 15,
      notes: "Burnout set",
    },
  ]);

  // Leg Day template exercises
  await db.insert(templateExercises).values([
    {
      templateId: legDayTemplate[0].id,
      exerciseId: exerciseMap.get("Squat")!,
      order: 1,
      targetSets: 5,
      targetReps: 5,
      notes: "Main compound movement",
    },
    {
      templateId: legDayTemplate[0].id,
      exerciseId: exerciseMap.get("Romanian Deadlift")!,
      order: 2,
      targetSets: 3,
      targetReps: 8,
      notes: "Hamstring and glute focus",
    },
    {
      templateId: legDayTemplate[0].id,
      exerciseId: exerciseMap.get("Leg Press")!,
      order: 3,
      targetSets: 3,
      targetReps: 12,
      notes: "Quad volume",
    },
    {
      templateId: legDayTemplate[0].id,
      exerciseId: exerciseMap.get("Lunges")!,
      order: 4,
      targetSets: 3,
      targetReps: 10,
      notes: "Each leg",
    },
    {
      templateId: legDayTemplate[0].id,
      exerciseId: exerciseMap.get("Calf Raise")!,
      order: 5,
      targetSets: 4,
      targetReps: 15,
      notes: "Calf development",
    },
  ]);

  // Back Day template exercises
  await db.insert(templateExercises).values([
    {
      templateId: backDayTemplate[0].id,
      exerciseId: exerciseMap.get("Deadlift")!,
      order: 1,
      targetSets: 4,
      targetReps: 5,
      notes: "Main compound movement",
    },
    {
      templateId: backDayTemplate[0].id,
      exerciseId: exerciseMap.get("Pull-ups")!,
      order: 2,
      targetSets: 4,
      targetReps: 8,
      notes: "Vertical pull",
    },
    {
      templateId: backDayTemplate[0].id,
      exerciseId: exerciseMap.get("Barbell Row")!,
      order: 3,
      targetSets: 4,
      targetReps: 8,
      notes: "Horizontal pull",
    },
    {
      templateId: backDayTemplate[0].id,
      exerciseId: exerciseMap.get("Face Pulls")!,
      order: 4,
      targetSets: 3,
      targetReps: 15,
      notes: "Rear delts and upper back",
    },
  ]);

  // Full Body template exercises
  await db.insert(templateExercises).values([
    {
      templateId: fullBodyTemplate[0].id,
      exerciseId: exerciseMap.get("Squat")!,
      order: 1,
      targetSets: 3,
      targetReps: 8,
      notes: "Lower body compound",
    },
    {
      templateId: fullBodyTemplate[0].id,
      exerciseId: exerciseMap.get("Bench Press")!,
      order: 2,
      targetSets: 3,
      targetReps: 8,
      notes: "Upper body push",
    },
    {
      templateId: fullBodyTemplate[0].id,
      exerciseId: exerciseMap.get("Barbell Row")!,
      order: 3,
      targetSets: 3,
      targetReps: 8,
      notes: "Upper body pull",
    },
    {
      templateId: fullBodyTemplate[0].id,
      exerciseId: exerciseMap.get("Overhead Press")!,
      order: 4,
      targetSets: 3,
      targetReps: 10,
      notes: "Shoulder development",
    },
    {
      templateId: fullBodyTemplate[0].id,
      exerciseId: exerciseMap.get("Romanian Deadlift")!,
      order: 5,
      targetSets: 3,
      targetReps: 10,
      notes: "Posterior chain",
    },
  ]);

  console.log("✅ Linked exercises to templates");
  console.log("🎉 Seeding completed successfully!");
}

// Run the seed function
seed()
  .catch((error) => {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  })
  .finally(() => {
    console.log("👋 Seed script finished");
    process.exit(0);
  });
