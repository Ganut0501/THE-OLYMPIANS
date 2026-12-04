export const Monographs = (props) => {
  return (
    <div className="w-80  justify-around">
      <div>
        <img src={props.url} alt="" />
      </div>
      <p>{props.time}</p>
      <h1>{props.title}</h1>
      <p>{props.text}</p>
      <h2>{props.name}</h2>
    </div>
  );
};
