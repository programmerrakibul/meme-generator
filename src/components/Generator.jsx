const Generator = (props) => {
  const { meme, handleInput, getImgUrl } = props;

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center gap-7">
        <div className="flex-1/2 space-y-1.5">
          <label
            htmlFor="top-text"
            className="text-gray-400 font-medium text-lg block"
          >
            Top Text
          </label>
          <input
            type="text"
            name="topText"
            id="top-text"
            value={meme.topText}
            onChange={handleInput}
            placeholder="Shut up"
            className="text-[#6B7280] py-1.5 p-4 border border-gray-300 rounded-md w-full"
          />
        </div>

        <div className="flex-1/2 space-y-1.5">
          <label
            htmlFor="bottom-text"
            className="text-gray-400 font-medium text-lg block"
          >
            Bottom Text
          </label>
          <input
            type="text"
            name="bottomText"
            id="bottom-text"
            value={meme.bottomText}
            onChange={handleInput}
            placeholder="And take my money"
            className="text-[#6B7280] py-1.5 p-4 border border-gray-300 rounded-md w-full"
          />
        </div>
      </div>
      <button
        onClick={getImgUrl}
        className="btn bg-[#9025B6] text-[#f2f2f2] btn-block mt-4 text-base font-medium"
      >
        Get a new meme image 🖼
      </button>
    </div>
  );
};

export default Generator;
