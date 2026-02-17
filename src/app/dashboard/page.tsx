import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect('/');
  }

  // TODO: Fetch user's workout data from database
  const mockStats = {
    totalWorkouts: 47,
    thisWeek: 4,
    weeklyGoal: 5,
    personalRecords: 12,
    currentStreak: 8
  };

  const recentWorkouts = [
    { id: 1, name: 'Upper Body Power', date: '2026-02-16', exercises: 6, duration: '52 min', status: 'completed' },
    { id: 2, name: 'Leg Day', date: '2026-02-14', exercises: 5, duration: '48 min', status: 'completed' },
    { id: 3, name: 'Push Day', date: '2026-02-12', exercises: 7, duration: '56 min', status: 'completed' },
  ];

  const weeklyProgress = (mockStats.thisWeek / mockStats.weeklyGoal) * 100;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Track your lifting progress and workouts</p>
        </div>

        {/* Primary CTA */}
        <Card className="mb-8 border-primary bg-gradient-to-r from-primary/10 to-primary/5">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div>
                <h2 className="text-2xl font-bold">Ready to lift?</h2>
                <p className="text-muted-foreground">Start tracking your workout now</p>
              </div>
              <Button size="lg" className="w-full sm:w-auto">
                Log Workout
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Workouts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{mockStats.totalWorkouts}</div>
              <p className="text-xs text-muted-foreground">All time sessions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>This Week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{mockStats.thisWeek}</div>
              <p className="text-xs text-muted-foreground">
                {mockStats.weeklyGoal - mockStats.thisWeek} more to reach goal
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Personal Records</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{mockStats.personalRecords}</div>
              <p className="text-xs text-muted-foreground">PRs achieved</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Current Streak</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{mockStats.currentStreak}</div>
              <p className="text-xs text-muted-foreground">Days in a row</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Recent Workouts - Takes 2 columns */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Workouts</CardTitle>
                    <CardDescription>Your latest training sessions</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentWorkouts.map((workout) => (
                    <div key={workout.id}>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{workout.name}</h3>
                            <Badge variant="secondary">{workout.status}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {workout.date}
                          </p>
                        </div>
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </div>
                      <div className="mt-2 flex gap-4 text-sm text-muted-foreground">
                        <span>{workout.exercises} exercises</span>
                        <span>•</span>
                        <span>{workout.duration}</span>
                      </div>
                      {workout.id !== recentWorkouts[recentWorkouts.length - 1].id && (
                        <Separator className="mt-4" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Takes 1 column */}
          <div className="space-y-6">
            {/* Weekly Progress Card */}
            <Card>
              <CardHeader>
                <CardTitle>Weekly Progress</CardTitle>
                <CardDescription>
                  {mockStats.thisWeek} of {mockStats.weeklyGoal} workouts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Progress value={weeklyProgress} className="h-2" />
                <div className="text-sm text-muted-foreground">
                  {weeklyProgress >= 100 ? (
                    <p className="text-green-600 dark:text-green-400">
                      🎉 Goal achieved this week!
                    </p>
                  ) : (
                    <p>
                      Keep it up! {mockStats.weeklyGoal - mockStats.thisWeek} more to go.
                    </p>
                  )}
                </div>
                <Button variant="outline" className="w-full">
                  View Analytics
                </Button>
              </CardContent>
            </Card>

            {/* Quick Access Card */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Access</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="exercises" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="exercises">Exercises</TabsTrigger>
                    <TabsTrigger value="templates">Templates</TabsTrigger>
                  </TabsList>
                  <TabsContent value="exercises" className="space-y-2">
                    <div className="space-y-2">
                      {['Bench Press', 'Squats', 'Deadlift', 'Overhead Press'].map((exercise) => (
                        <Button
                          key={exercise}
                          variant="ghost"
                          className="w-full justify-start"
                          size="sm"
                        >
                          {exercise}
                        </Button>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full" size="sm">
                      Browse All Exercises
                    </Button>
                  </TabsContent>
                  <TabsContent value="templates" className="space-y-2">
                    <div className="space-y-2">
                      {['Push Day', 'Pull Day', 'Leg Day'].map((template) => (
                        <Button
                          key={template}
                          variant="ghost"
                          className="w-full justify-start"
                          size="sm"
                        >
                          {template}
                        </Button>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full" size="sm">
                      Create Template
                    </Button>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
