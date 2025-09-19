const Meme = ({ meme }) => {
  return (
    <div className="relative mb-8">
      <img src={meme.imgUrl} alt="Meme Image" className="max-h-full" />
      <span className="absolute top-8 left-[50%] -translate-x-[50%] text-3xl font-semibold text-shadow-lg text-shadow-black text-center block w-full">
        {meme.topText}
      </span>
      <span className="absolute bottom-8 left-[50%] -translate-x-[50%] text-3xl font-semibold text-shadow-lg text-shadow-black text-center block w-full">
        {meme.bottomText}
      </span>
    </div>
  );
};

export default Meme;
