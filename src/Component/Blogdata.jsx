const blogData = [
 {
    id: 0,
    title: "Atomic Habits",
    author: "James Clear",
    image: "https://m.media-amazon.com/images/I/91bYsX41DVL.jpg",
    date: "2022-10-01",
    category: "Self-help",
    excerpt: "Discover how small daily habits can lead to remarkable life changes. James Clear breaks down the science of habit formation and offers practical strategies for success.",
    content: [
      "Atomic Habits dives into how tiny, consistent changes compound into significant improvements over time.",
      "James Clear emphasizes the importance of systems over goals and how identity plays a central role in behavior change.",
      "With actionable techniques and real-world examples, readers learn how to create good habits and break bad ones effectively."
    ]
  },
  {
    id: 1,
    title: "Deep Work",
    author: "Cal Newport",
    image: "https://m.media-amazon.com/images/I/81vpsIs58WL.jpg",
    date: "2022-08-10",
    category: "Focus",
    excerpt: "A guide to mastering focus in a distracted world. Learn how deep work is the key to achieving high productivity and career success.",
    content: [
      "Cal Newport explores the power of focused, undistracted work and its impact on professional success.",
      "He explains how distractions prevent meaningful achievements and why cultivating deep work is essential in today’s economy.",
      "The book offers practical strategies to eliminate distractions and create an environment that supports deep focus."
    ]
  },
  {
    id: 2,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    image: "https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg",
    date: "2022-07-20",
    category: "Finance",
    excerpt: "Kiyosaki contrasts two perspectives on money, wealth, and investing from his two 'dads'—teaching financial independence.",
    content: [
      "Robert Kiyosaki shares his experiences growing up with two father figures: one financially educated and one not.",
      "He explains fundamental concepts like assets vs. liabilities, financial literacy, and the importance of entrepreneurship.",
      "The book encourages readers to break out of the paycheck-to-paycheck cycle and build wealth through smart investments."
    ]
  },
  {
    id: 3,
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    image: "https://m.media-amazon.com/images/I/71QKQ9mwV7L.jpg",
    date: "2022-06-18",
    category: "Personal Development",
    excerpt: "A counterintuitive guide to living a good life by caring less about what doesn’t matter and focusing on what does.",
    content: [
      "Mark Manson encourages readers to focus only on what truly matters in life and let go of the rest.",
      "Instead of chasing constant positivity, he highlights the value of embracing hardships to find meaning.",
      "Through humor and honesty, Manson delivers life advice rooted in responsibility, boundaries, and values."
    ]
  },
  {
    id: 4,
    title: "Start with Why",
    author: "Simon Sinek",
    image: "https://covers.openlibrary.org/b/isbn/9781591846444-L.jpg",
    date: "2022-05-11",
    category: "Leadership",
    excerpt: "Sinek explains how great leaders inspire action by starting with a clear sense of 'Why'.",
    content: [
      "Simon Sinek reveals the power of beginning with a purpose – the 'Why' behind your work or mission.",
      "He shares examples of successful companies and leaders who lead with clarity, trust, and inspiration.",
      "The book is a call to action for individuals and organizations to find their 'Why' and lead from it."
    ]
  },
  {
    id: 5,
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    image: "https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg",
    date: "2022-04-05",
    category: "Psychology",
    excerpt: "Explore the two systems of thought that drive decision-making: the fast, intuitive mind and the slow, rational mind.",
    content: [
      "Daniel Kahneman introduces two modes of thinking: fast (intuitive) and slow (deliberative).",
      "He explains how cognitive biases impact our decisions and judgments.",
      "The book challenges readers to recognize the limits of intuition and improve critical thinking."
    ]
  },
  {
    id: 6,
    title: "Can't Hurt Me",
    author: "David Goggins",
    image: "https://covers.openlibrary.org/b/isbn/9781544512273-L.jpg",
    date: "2022-03-25",
    category: "Motivation",
    excerpt: "Navy SEAL David Goggins shares his story of mental toughness, endurance, and how to push beyond limits.",
    content: [
      "David Goggins shares his transformation from a depressed, overweight man to an elite warrior.",
      "He emphasizes mental toughness, self-discipline, and embracing discomfort.",
      "The book inspires readers to unlock their full potential through perseverance."
    ]
  },
  {
    id: 7,
    title: "The Power of Now",
    author: "Eckhart Tolle",
    image: "https://covers.openlibrary.org/b/isbn/9781577314806-L.jpg",
    date: "2022-03-01",
    category: "Spirituality",
    excerpt: "A spiritual guide to living in the present moment and freeing yourself from the control of the mind.",
    content: [
      "Eckhart Tolle explores the importance of living in the present moment.",
      "He reveals how the mind and ego can trap us in past regrets and future worries.",
      "The book guides readers toward inner peace and spiritual awakening."
    ]
  },
  {
    id: 8,
    title: "Essentialism: The Disciplined Pursuit of Less",
    author: "Greg McKeown",
    image: "https://covers.openlibrary.org/b/isbn/9780804137386-L.jpg",
    date: "2022-02-10",
    category: "Time Management",
    excerpt: "A guide to focusing on what truly matters by eliminating the non-essential and doing less, but better.",
    content: [
      "Greg McKeown promotes the mindset of 'less but better' to maximize impact.",
      "He teaches how to eliminate distractions and focus on what truly matters.",
      "The book is a roadmap to intentional living and disciplined choices."
    ]
  },
  {
    id: 9,
    title: "How to Win Friends and Influence People",
    author: "Dale Carnegie",
    image: "https://covers.openlibrary.org/b/isbn/9780671027032-L.jpg",
    date: "2022-01-05",
    category: "Communication",
    excerpt: "Timeless principles on building relationships, persuasion, and effective communication.",
    content: [
      "Dale Carnegie shares principles for winning people over and building rapport.",
      "He emphasizes listening, appreciation, and empathy in interactions.",
      "The book remains a foundational guide for personal and professional success."
    ]
  },
  {
    id: 10,
    title: "Ikigai: The Japanese Secret to a Long and Happy Life",
    author: "Héctor García & Francesc Miralles",
    image: "https://m.media-amazon.com/images/I/71tbalAHYCL.jpg",
    date: "2021-12-22",
    category: "Philosophy",
    excerpt: "Explore the Japanese concept of 'Ikigai'—a reason for being—and how it leads to a fulfilling life.",
    content: [
      "The authors explore the Japanese philosophy of 'Ikigai'—your reason for being.",
      "They examine habits of the world's longest-living people in Okinawa.",
      "The book combines health, purpose, and community for a meaningful life."
    ]
  },
  {
    id: 11,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    image: "https://m.media-amazon.com/images/I/71g2ednj0JL.jpg",
    date: "2021-11-17",
    category: "Finance",
    excerpt: "Insights into how emotions and behavior impact financial decisions more than intelligence does.",
    content: [
      "Morgan Housel explains how behavior affects money decisions more than knowledge.",
      "He shares real-life stories to show the power of patience, risk, and luck.",
      "The book encourages a calm, long-term view of personal finance."
    ]
  },
 {
    id: 12,
    title: "Man's Search for Meaning",
    author: "Viktor E. Frankl",
    image: "https://covers.openlibrary.org/b/isbn/9780807014271-L.jpg",
    date: "2021-10-14",
    category: "Biography",
    excerpt: "Holocaust survivor Viktor Frankl shares his experience and the importance of finding purpose in life.",
    content: [
      "Frankl shares his experience in Nazi concentration camps.",
      "He emphasizes the importance of finding meaning in all forms of existence.",
      "This book teaches that suffering can be turned into achievement and purpose."
    ]
  },
  {
    id: 13,
    title: "Grit: The Power of Passion and Perseverance",
    author: "Angela Duckworth",
    image: "https://covers.openlibrary.org/b/isbn/9781501111105-L.jpg",
    date: "2021-09-07",
    category: "Success",
    excerpt: "Duckworth argues that passion and perseverance—not talent—are key to success.",
    content: [
      "Explores why some people work harder and longer than others.",
      "Proves how grit can be a better predictor of success than intelligence.",
      "Gives real-world examples of perseverance beating talent."
    ]
  },
  {
    id: 14,
    title: "Essentialism",
    author: "Greg McKeown",
    image: "https://covers.openlibrary.org/b/isbn/9780804137386-L.jpg",
    date: "2021-08-01",
    category: "Productivity",
    excerpt: "Learn how to focus on what truly matters and eliminate the non-essential from your life.",
    content: [
      "Teaches how to say 'no' and focus only on what really matters.",
      "Shows the cost of doing too much and how to simplify.",
      "Helps you find clarity in your priorities."
    ]
  },
  {
    id: 15,
    title: "Outliers",
    author: "Malcolm Gladwell",
    image: "https://m.media-amazon.com/images/I/71HMyqG6MRL.jpg",
    date: "2021-07-20",
    category: "Success",
    excerpt: "Gladwell explores the hidden factors—like culture and timing—that contribute to high success.",
    content: [
      "Introduces the '10,000-hour rule' for mastering skills.",
      "Shows how upbringing and environment affect success.",
      "Reveals that success is not just personal effort, but also opportunity."
    ]
  },
  {
    id: 16,
    title: "Ego is the Enemy",
    author: "Ryan Holiday",
    image: "https://m.media-amazon.com/images/I/71UypkUjStL.jpg",
    date: "2021-06-12",
    category: "Self-awareness",
    excerpt: "Ryan Holiday explains how ego holds us back and how to build humility, discipline, and purpose.",
    content: [
      "Discusses how ego can destroy ambition and progress.",
      "Promotes humility and continual learning.",
      "Draws examples from historical and modern leaders."
    ]
  },
  {
    id: 17,
    title: "The Alchemist",
    author: "Paulo Coelho",
    image: "https://m.media-amazon.com/images/I/71aFt4+OTOL._AC_UL600_SR600,600_.jpg",
    date: "2021-05-01",
    category: "Fiction",
    excerpt: "A mystical story about following your dreams and listening to your heart.",
    content: [
      "Follows a young shepherd’s journey to find treasure.",
      "Encourages readers to pursue their personal legend.",
      "Filled with spiritual insights and life lessons."
    ]
  },
  {
    id: 18,
    title: "Daring Greatly",
    author: "Brené Brown",
    image: "https://covers.openlibrary.org/b/isbn/9781592408412-L.jpg",
    date: "2021-04-15",
    category: "Vulnerability",
    excerpt: "Brown explores how embracing vulnerability can transform how we live, love, parent, and lead.",
    content: [
      "Shows that vulnerability is not weakness, but strength.",
      "Explains how shame holds us back from meaningful connections.",
      "Encourages courage and openness in all areas of life."
    ]
  }
];

export default blogData;
