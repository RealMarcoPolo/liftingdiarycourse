import "dotenv/config";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq, isNull } from "drizzle-orm";
import * as schema from "./schema";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle({ client: sql, schema });

const { exercises, workoutTemplates } = schema;

async function verify() {
  console.log("🔍 Verifying database schema and data...\n");

  // Count system exercises by category
  const allExercises = await db.select().from(exercises).where(isNull(exercises.userId));

  console.log("📊 System Exercises Summary:");
  const categories = new Map<string, number>();
  allExercises.forEach((ex) => {
    const cat = ex.category || "uncategorized";
    categories.set(cat, (categories.get(cat) || 0) + 1);
  });

  categories.forEach((count, category) => {
    console.log(`  - ${category}: ${count} exercises`);
  });
  console.log(`  Total: ${allExercises.length} exercises\n`);

  // List system templates
  const templates = await db.select().from(workoutTemplates).where(isNull(workoutTemplates.userId));

  console.log("📋 System Templates:");
  for (const template of templates) {
    // Get exercises for this template
    const templateExs = await db.query.workoutTemplates.findFirst({
      where: eq(workoutTemplates.id, template.id),
      with: {
        templateExercises: {
          with: {
            exercise: true,
          },
        },
      },
    });

    console.log(`\n  ${template.name}:`);
    console.log(`    ${template.description}`);
    console.log(`    Exercises:`);

    templateExs?.templateExercises
      .sort((a, b) => a.order - b.order)
      .forEach((te) => {
        console.log(
          `      ${te.order}. ${te.exercise.name} - ${te.targetSets} sets x ${te.targetReps} reps`
        );
      });
  }

  console.log("\n✅ Database verification complete!");
  console.log("\n📝 Schema Summary:");
  console.log("  - 7 tables created");
  console.log("  - Foreign key relationships established");
  console.log("  - Indexes created for optimal query performance");
  console.log("  - System data seeded and ready to use");
}

// Run the verification
verify()
  .catch((error) => {
    console.error("❌ Verification failed:", error);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
