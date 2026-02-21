import mongoose from "mongoose";
import Post from "./post.js"; 
import * as dotenv from "dotenv";

dotenv.config();

const dummyPosts = [
  {
    name: "Harsh",
    prompt: "A futuristic city floating in the clouds",
    photo: "https://media.istockphoto.com/id/520467785/photo/floating-through-the-cosmos.jpg?s=612x612&w=0&k=20&c=UUyMqmxDLB0kdgzJQn5qT3xMEBRUbDySGcMzw6Fo3SM="
  },
  {
    name: "Aarav",
    prompt: "A robot playing guitar in space",
    photo: "https://static.vecteezy.com/system/resources/thumbnails/050/621/268/small/a-robot-playing-a-guitar-in-front-of-a-group-of-robots-free-video.jpg"
  },
  {
    name: "Riya",
    prompt: "A magical forest with glowing trees",
    photo: "https://static.vecteezy.com/system/resources/thumbnails/052/140/289/small_2x/magical-forest-under-the-starry-night-sky-with-glowing-trees-and-a-magical-cosmic-atmosphere-fantasy-nature-scene-with-mysterious-trees-and-colorful-flowers-free-video.jpg"
  },
  {
    name: "Ananya",
    prompt: "Cyberpunk street at night with neon lights",
    photo: "https://thumbs.dreamstime.com/b/cyberpunk-city-street-night-rain-reflecting-neon-signs-360877890.jpg"
  },
  {
    name: "Kabir",
    prompt: "A dragon flying over mountains at sunset",
    photo: "https://thumbs.dreamstime.com/b/red-dragon-flying-over-snowy-mountain-peaks-sunset-350207794.jpg"
  }
];

const seedDB = async () => {
    console.log(process.env.MONGODB_URL);
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("MongoDB Connected");

    await Post.deleteMany(); 
    await Post.insertMany(dummyPosts);

    console.log("Dummy data inserted!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDB();