// All text that appears on the slides, plus the speaker script for each slide.
export const team = {
  batch: "74B",
  university: "World University of Bangladesh",
  // Order of speaking: Hridoy opens (slides 1-3), Rohan closes (slides 4-6).
  members: [
    { name: "Hridoy Dhar", short: "Hridoy", roll: "5442", part: "Slides 1 – 3" },
    { name: "Md. Sakibul Hasan Rohan", short: "Rohan", roll: "5458", part: "Slides 4 – 6" },
  ],
};

export type SlideMeta = { title: string; speaker: 0 | 1; steps: number; script: string; cue: string };

// `steps` = how many presenter clicks the slide has before moving on (Next / → / Space).
export const slides: SlideMeta[] = [
  {
    title: "The Power of Positive Thinking",
    speaker: 0,
    steps: 0,
    cue: "Hridoy starts. Pause for a moment and let the picture speak first. Point to Rohan when you say his name.",
    script:
      "Good morning, everyone. My name is Hridoy Dhar, and this is my friend, Md. Sakibul Hasan Rohan. Today, we want to talk about something that can change our whole life: the power of positive thinking. Look at this picture. A person is standing on a mountain, looking at the sunrise. After a long, dark night, the light always comes back. Our mind works the same way. A small change in how we think can change everything.",
  },
  {
    title: "What Is Positive Thinking?",
    speaker: 0,
    steps: 1,
    cue: "Read the dark thought. Then press Next (or click the button) to change it.",
    script:
      "So, what is positive thinking? Positive thinking means choosing hope, even when life becomes difficult. It does not mean we ignore our problems. It means we believe in ourselves, we focus on solutions, we learn from our mistakes, and we never give up easily. Look at this thought. Many of us often say, \"I can't do this.\" Now watch what happens when we change it to, \"I will try again.\" The problem is the same, but the feeling is completely different. The dark rain turns into a bright sunrise.",
  },
  {
    title: "Why Is It Important?",
    speaker: 0,
    steps: 0,
    cue: "Point to each card from left to right. After the last sentence, step aside for Rohan.",
    script:
      "Why is positive thinking important? Because it helps us face life's challenges. First, it gives us more confidence. We start to trust ourselves. Second, it gives us less stress. Our mind feels calmer and lighter. Third, it helps with better problem solving. When we stay calm, we can see answers more clearly. And fourth, it gives us stronger motivation. We keep moving toward our goals, even when the road is long. As students, we face exams, deadlines and pressure every day. Positive thinking helps us handle all of it. Now, my friend Rohan will show you two different mindsets.",
  },
  {
    title: "Two Different Mindsets",
    speaker: 1,
    steps: 1,
    cue: "Rohan takes over here. Start on the negative side. Press Next (or click Positive Mindset) to switch.",
    script:
      "Thank you, Hridoy. Hello, everyone. I am Md. Sakibul Hasan Rohan. Let's compare two different mindsets. Imagine two students get the same difficult assignment. The first student has a negative mindset and thinks: \"I can't do it. I always fail. This is too difficult.\" Because of these thoughts, this student stops before even starting. The second student has a positive mindset and thinks: \"I'll give it a try. I can learn from this. I will find a way.\" The problem is exactly the same. Only the thinking is different, and that difference changes the result. The way we think changes how we respond to problems.",
  },
  {
    title: "How Can We Think Positively?",
    speaker: 1,
    steps: 5,
    cue: "Press Next once for each habit. Each press lights up one step.",
    script:
      "So, how can we think positively? The good news is that positive thinking is a habit. We can build it every day, step by step, just like climbing stairs. Step one: believe in yourself. You are stronger than you think. Step two: learn from mistakes. Every mistake is a lesson, not the end. Step three: be thankful. Every day, remember a few good things in your life. Step four: stay around positive people. The people around us shape our thinking. And step five: never stop trying. Small steps, every day, take us to a brighter place.",
  },
  {
    title: "Your Mindset Matters",
    speaker: 1,
    steps: 0,
    cue: "Slow down. Say the quote clearly. Hridoy steps forward again, and you both say thank you.",
    script:
      "Let us finish with one simple idea. You cannot always control what happens to you, but you can control how you respond. Life will not always be easy. There will be rain. But we can always choose hope. So, think positive, stay strong, and keep moving forward. From Hridoy and me, thank you very much for listening.",
  },
];

export const credits = [
  ["Mountain summit at sunrise", "Mario von Rotz"],
  ["Rainy road at night", "Igor Karimov"],
  ["Golden sunrise over Bagan", "farfar"],
  ["Arms raised in the sun", "Guillaume de Germain"],
  ["Misty morning river", "Jonny Gios"],
  ["Light bulb and bokeh", "Liana S"],
  ["Sunrise hike", "Tim Foster"],
  ["Winter night street", "Jonas Smith"],
  ["Sun through tall grass", "Liana S"],
  ["Walking toward the sunrise", "Soroush Alavi"],
] as const;
