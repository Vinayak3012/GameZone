import bottom from "../../assets/game/bottom.webp";
import cat from "../../assets/game/cat.webp";
import cow from "../../assets/game/cow.webp";
import dog from "../../assets/game/dog.webp";
import left from "../../assets/game/left.webp";
import lotus from "../../assets/game/lotus.webp";
import mogra from "../../assets/game/mogra.webp";
import rat from "../../assets/game/rat.webp";
import right from "../../assets/game/right.webp";
import rose from "../../assets/game/rose.webp";
import sunflower from "../../assets/game/sunflower.webp";
import top from "../../assets/game/top.webp";

const images = {
  bottom,
  cat,
  cow,
  dog,
  left,
  lotus,
  mogra,
  rat,
  right,
  rose,
  sunflower,
  top,
};

export default function ImgBox({ color, img_name }) {
  return (
    <div
      className="relative w-20 h-20 flex items-center justify-center 
      rounded-full transition-all duration-300 
      hover:scale-110 hover:shadow-[0_0_15px_rgba(0,255,255,0.6)]"
      style={{ backgroundColor: color }}
    >
      {img_name?.length !== 0 && (
        <img
          className="w-18 h-18 rounded-full object-cover"
          src={images[img_name]}
          alt=""
        />
      )}

      {/* Neon ring effect */}
      <div className="absolute inset-0 rounded-full border border-cyan-400/40 pointer-events-none"></div>
    </div>
  );
}
