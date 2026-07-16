import './catwork.scss';
import type {Photo, PhotoName} from "./types.tsx";

function CatPhoto ({photo, photoName}:{photo: Photo, photoName: PhotoName}) {
  return <div className="photo">
    <img src={`${photo.url}`} alt=""/>
    <div className={`name ${photoName.color}`}>
      <span>{photoName.name}</span>
    </div>
  </div>
}

export default CatPhoto;