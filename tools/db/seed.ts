/**
 * Database seed script — populates the exercises table with a starter catalog.
 *
 * Usage: npx tsx tools/db/seed.ts
 *
 * TODO: Connect to database and insert exercise rows
 */

interface SeedExercise {
  name: string;
  muscleGroups: string[];
  equipment: string | null;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructions: string;
}

const EXERCISES: SeedExercise[] = [
  // Chest
  { name: 'Barbell Bench Press', muscleGroups: ['chest', 'shoulders', 'arms'], equipment: 'barbell', difficulty: 'intermediate', instructions: 'Lie on bench, grip bar shoulder-width, lower to chest, press up.' },
  { name: 'Push-Up', muscleGroups: ['chest', 'shoulders', 'arms', 'core'], equipment: null, difficulty: 'beginner', instructions: 'Hands shoulder-width, lower body to floor, push up.' },
  { name: 'Dumbbell Fly', muscleGroups: ['chest'], equipment: 'dumbbell', difficulty: 'intermediate', instructions: 'Lie on bench, arms extended, lower dumbbells in arc, squeeze back up.' },

  // Back
  { name: 'Pull-Up', muscleGroups: ['back', 'arms'], equipment: null, difficulty: 'intermediate', instructions: 'Hang from bar, pull chin above bar, lower with control.' },
  { name: 'Barbell Row', muscleGroups: ['back', 'arms'], equipment: 'barbell', difficulty: 'intermediate', instructions: 'Hinge at hips, pull bar to lower chest, squeeze shoulder blades.' },
  { name: 'Lat Pulldown', muscleGroups: ['back', 'arms'], equipment: 'cable', difficulty: 'beginner', instructions: 'Grip bar wide, pull to upper chest, control the return.' },

  // Shoulders
  { name: 'Overhead Press', muscleGroups: ['shoulders', 'arms'], equipment: 'barbell', difficulty: 'intermediate', instructions: 'Press bar from shoulders overhead, lock out arms.' },
  { name: 'Lateral Raise', muscleGroups: ['shoulders'], equipment: 'dumbbell', difficulty: 'beginner', instructions: 'Raise dumbbells to sides until parallel with floor.' },

  // Arms
  { name: 'Barbell Curl', muscleGroups: ['arms'], equipment: 'barbell', difficulty: 'beginner', instructions: 'Curl bar from thighs to shoulders, keep elbows pinned.' },
  { name: 'Tricep Dip', muscleGroups: ['arms', 'chest'], equipment: null, difficulty: 'intermediate', instructions: 'Lower body between parallel bars, press back up.' },

  // Core
  { name: 'Plank', muscleGroups: ['core'], equipment: null, difficulty: 'beginner', instructions: 'Hold push-up position on forearms, keep body straight.' },
  { name: 'Hanging Leg Raise', muscleGroups: ['core'], equipment: null, difficulty: 'advanced', instructions: 'Hang from bar, raise legs to parallel, lower with control.' },

  // Legs
  { name: 'Barbell Squat', muscleGroups: ['legs', 'core'], equipment: 'barbell', difficulty: 'intermediate', instructions: 'Bar on upper back, squat to parallel, drive up through heels.' },
  { name: 'Romanian Deadlift', muscleGroups: ['legs', 'back'], equipment: 'barbell', difficulty: 'intermediate', instructions: 'Hinge at hips, lower bar along legs, feel hamstring stretch.' },
  { name: 'Leg Press', muscleGroups: ['legs'], equipment: 'machine', difficulty: 'beginner', instructions: 'Feet shoulder-width on platform, press out, lower with control.' },
  { name: 'Walking Lunge', muscleGroups: ['legs', 'core'], equipment: null, difficulty: 'beginner', instructions: 'Step forward, lower back knee to floor, alternate legs.' },
];

async function seed(): Promise<void> {
  console.log(`Seeding ${EXERCISES.length} exercises...`);
  // TODO: Connect to DB, insert exercises, close connection
  console.log('Seed script not yet connected to database.');
}

seed().catch(console.error);
