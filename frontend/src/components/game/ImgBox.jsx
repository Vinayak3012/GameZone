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

// Size prop: pixel size of the box (passed from parent based on grid density)
export default function ImgBox({ color, img_name, size = 72 }) {
  const borderRadius = size >= 56 ? "50%" : "40%";
  const imgSize = Math.round(size * 0.88);

  return (
    <div
      className="relative flex items-center justify-center
        transition-all duration-300
        hover:scale-110 hover:shadow-[0_0_12px_rgba(0,255,255,0.5)]"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: color,
        borderRadius,
        flexShrink: 0,
      }}
    >
      {img_name?.length !== 0 && (
        <img
          className="object-cover"
          style={{
            width: `${imgSize}px`,
            height: `${imgSize}px`,
            borderRadius,
          }}
          src={images[img_name]}
          alt=""
        />
      )}
      {/* Neon ring */}
      <div
        className="absolute inset-0 border border-cyan-400/35 pointer-events-none"
        style={{ borderRadius }}
      />
    </div>
  );
}
