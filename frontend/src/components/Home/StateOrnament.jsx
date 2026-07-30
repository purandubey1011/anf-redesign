import "./state-ornaments.css";

const StateOrnament = ({ image, state, placement, light = false }) => (
  <img
    className={`state-ornament state-ornament--${placement}${light ? " state-ornament--light" : ""}`}
    src={image}
    alt=""
    aria-hidden="true"
    data-state={state}
    loading="lazy"
  />
);

export default StateOrnament;
