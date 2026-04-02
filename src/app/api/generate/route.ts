import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { raceDistance, currentFitness, goalTime, weeksToTrain, currentPace, raceDate, additionalNotes } =
    await req.json();

  const prompt = `You are an elite running coach and exercise physiologist. Generate a comprehensive, phase-based race training plan based on:

- **Race Distance:** ${raceDistance || "Half Marathon (13.1 miles / 21.1 km)"}
- **Current Fitness Level:** ${currentFitness || "Recreational runner, running 2-3x per week"}
- **Goal Race Time:** ${goalTime || "Sub 1:45 for half marathon"}
- **Weeks Available to Train:** ${weeksToTrain || "12 weeks"}
- **Current Average Pace:** ${currentPace || "7:30/mi (4:40/km)"}
- **Target Race Date:** ${raceDate || "TBD"}
- **Additional Notes:** ${additionalNotes || "N/A"}

Generate a comprehensive training plan with:

## Race Overview & Goal Analysis
- Pacing strategy for goal time
- Required average pace per mile/km
- Key splits and checkpoints

## Training Phase Overview
Breakdown of phases (Base → Build → Peak → Taper) with weeks allocated to each.

## Weekly Training Plan (Week-by-Week)
For each week, provide:
- **Focus:** [e.g., Base building, threshold, long run]
- **Monday:** Rest or cross-training
- **Tuesday:** Quality workout (speed/hill/tempo)
- **Wednesday:** Easy run or cross-training
- **Thursday:** Quality session (intervals/tempo)
- **Friday:** Rest
- **Saturday:** Easy run
- **Sunday:** Long run (with distance and pace guidance)
- Weekly mileage total and % change from prior week

## Pace Zones
Define training pace zones:
- Easy / Recovery pace
- Marathon pace
- Threshold / Tempo pace
- Interval / VO2max pace
- Sprint / Strides

## Taper Week Plan
Detailed plan for the 2 weeks before race day including:
- Volume reduction
- Sharpening workouts
- Race morning prep

## Race Day Strategy
- Pre-race meal and hydration
- Warm-up routine
- Race-day pacing (negative split vs even pacing)
- Effort cues and RPE guide
- What to do if behind/at pace at mile markers

## Strength & Mobility
Supplementary exercises for runners to prevent injury.

## Cross-Training & Recovery
Active recovery activities and why they matter.

Format everything clearly with tables where appropriate. Use running emojis (🏃‍♂️🏃‍♀️⏱️🗺️💪).`;

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "API key not configured" }, { status: 500 });
  }

  const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 3000,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    return NextResponse.json({ error: err }, { status: 500 });
  }

  const data = await response.json();
  const text = data.choices?.[0]?.message?.content || "No response generated.";
  return NextResponse.json({ result: text });
}
