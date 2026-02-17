import bottom from "../../assets/game/bottom.jpg";
import cat from "../../assets/game/cat.jpg";
import cow from "../../assets/game/cow.jpg";
import dog from "../../assets/game/dog.jpg";
import left from "../../assets/game/left.png";
import lotus from "../../assets/game/lotus.jpg";
import mogra from "../../assets/game/mogra.jpg";
import rat from "../../assets/game/rat.jpg";
import right from "../../assets/game/right.jpg";
import rose from "../../assets/game/rose.jpg";
import sunflower from "../../assets/game/sunflower.jpg";
import top from "../../assets/game/top.jpg";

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
