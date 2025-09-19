import { useEffect, useState } from "react";
import Meme from "./Meme";
import Generator from "./Generator";

const Main = () => {
  const [meme, setMeme] = useState({
    topText: "Shut up",
    bottomText: "And take my money",
    imgUrl: "https://i.imgflip.com/28j0te.jpg",
  });

  const [memesImgUrl, setMemesImgUrl] = useState([]);

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then((res) => res.json())
      .then((data) => setMemesImgUrl(data.data.memes));
  }, []);

  const getImgUrl = () => {
    const randomIndex = Math.floor(Math.random() * memesImgUrl.length);
    const imgUrl = memesImgUrl[randomIndex].url;

    setMeme((prevMeme) => ({
      ...prevMeme,
      imgUrl: imgUrl,
    }));
  };

  const handleInput = (e) => {
    const { value, name } = e.currentTarget;

    console.log(e);

    setMeme((prevMeme) => ({
      ...prevMeme,
      [name]: value,
    }));
  };

  return (
    <div className="max-w-xl h-16 mx-auto px-7">
      <Generator meme={meme} getImgUrl={getImgUrl} handleInput={handleInput} />
      <Meme meme={meme} />
    </div>
  );
};

export default Main;
