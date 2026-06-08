const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Post = require('./models/Post');
const Comment = require('./models/Comment');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected ✅');

  await User.deleteMany(); await Post.deleteMany(); await Comment.deleteMany();

  const users = await User.insertMany([
    { username: 'alex_dev', email: 'alex@blog.com', password: await bcrypt.hash('pass123', 10) },
    { username: 'sarah_writes', email: 'sarah@blog.com', password: await bcrypt.hash('pass123', 10) },
    { username: 'techbro_mike', email: 'mike@blog.com', password: await bcrypt.hash('pass123', 10) }
  ]);

  const posts = await Post.insertMany([
    { title: 'My First Week as a Developer 🚀', content: 'Honestly did not expect this journey to be so intense. Day 1 I barely knew what a terminal was. By Day 7 I had built my first REST API. The learning curve is real but so is the reward. If you are just starting out — keep going, it gets better every single day!', author: users[0]._id, likes: [users[1]._id, users[2]._id] },
    { title: 'Why I Switched from Java to JavaScript', content: 'Java was my first love. Strictly typed, object oriented, and very corporate. But the moment I touched Node.js something clicked. The speed of development, the npm ecosystem, and the fact that I could use the same language on frontend and backend changed everything for me.', author: users[1]._id, likes: [users[0]._id] },
    { title: 'Top 5 VS Code Extensions You Need Right Now', content: 'After 2 years of coding I have tried hundreds of extensions. Here are the 5 I cannot live without: 1. Prettier for auto formatting. 2. GitLens for git history. 3. Thunder Client for API testing. 4. ES7 Snippets for React. 5. Error Lens for inline errors. Install all of them right now!', author: users[2]._id, likes: [users[0]._id, users[1]._id] },
    { title: 'How I Built a Full Stack App in 7 Days', content: 'The challenge was simple — build something real in one week. I picked a blog platform because it covers everything: authentication, CRUD operations, relational data, and a decent UI. By day 3 the backend was done. By day 5 the frontend was connected. Days 6 and 7 were pure styling and bug fixing.', author: users[0]._id, likes: [users[2]._id] },
    { title: 'MongoDB vs MySQL — Which Should You Learn First?', content: 'This is the most asked question by beginners. My honest answer is MongoDB first. The schema-free approach lets you move fast without worrying about migrations. Once you understand data relationships conceptually, switching to MySQL is easy. Start flexible, go strict later.', author: users[1]._id, likes: [users[0]._id, users[2]._id] }
  ]);

  await Comment.insertMany([
    { text: 'This is so relatable 😭 week 1 was rough for me too!', author: users[1]._id, post: posts[0]._id },
    { text: 'loved this post bro keep it up 🔥🔥', author: users[2]._id, post: posts[0]._id },
    { text: 'same experience here!! the terminal scared me so much at first lol', author: users[1]._id, post: posts[0]._id },

    { text: 'JavaScript just hits different ngl 😤', author: users[0]._id, post: posts[1]._id },
    { text: 'finally someone said it!! Java is so verbose omg', author: users[2]._id, post: posts[1]._id },
    { text: 'great read! sharing this with my bootcamp group 🙌', author: users[0]._id, post: posts[1]._id },

    { text: 'Error Lens is a GAME CHANGER thank you for this!!', author: users[1]._id, post: posts[2]._id },
    { text: 'already had 4 of these, installing Thunder Client now 👀', author: users[0]._id, post: posts[2]._id },
    { text: 'need a part 2 of this please!!', author: users[1]._id, post: posts[2]._id },

    { text: 'this is literally my internship project 😂 taking notes', author: users[2]._id, post: posts[3]._id },
    { text: 'day 6 styling is always the most fun part 🎨', author: users[1]._id, post: posts[3]._id },
    { text: 'inspired me to start my own 7 day challenge!', author: users[0]._id, post: posts[3]._id },

    { text: 'MongoDB first is the right answer 100%', author: users[2]._id, post: posts[4]._id },
    { text: 'wish someone told me this before I spent 3 months on MySQL 😭', author: users[0]._id, post: posts[4]._id },
    { text: 'great post!! bookmarked 🔖', author: users[2]._id, post: posts[4]._id }
  ]);

  console.log('5 posts and 15 comments added ✅');
  process.exit();
}

seed();
