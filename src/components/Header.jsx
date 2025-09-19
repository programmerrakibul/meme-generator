import memeLogo from "../assets/troll-face.png";

const Header = () => {
  return (
    <header className="max-w-xl h-16 mx-auto bg-[#9025B6] flex items-center mb-8">
      <nav className="px-7 flex items-center gap-1.5">
        <img src={memeLogo} alt="Meme Logo" className="w-8 inline-block" />
        <span className="text-2xl font-semibold">Meme Generator</span>
      </nav>
    </header>
  );
};

export default Header;
