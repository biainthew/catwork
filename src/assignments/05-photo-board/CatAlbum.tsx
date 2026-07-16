import './catwork.scss';
import photoNames from '../../data/photoNames.json'
import CatPhoto from "./CatPhoto.tsx";
import {useEffect, useState} from "react";
import Skeleton from "./Skeleton.tsx";
import type {Photo} from "./types.tsx";

function CatAlbum() {

  const [photos, setPhotos] = useState<Photo[]>([]);
  const [reloadKey, setReloadKey] = useState(0);
  const [status, setStatus] = useState<"loading"|"success"|"error">("loading");

  useEffect(() => {
    async function fetchData() {
      try {
        setStatus("loading");
        const res = await fetch('https://api.thecatapi.com/v1/images/search?limit=8');
        if (res.ok) {
          setStatus("success");
          const data = await res.json();
          const sliced = data.slice(0, 8);
          setPhotos(sliced);
        } else {
          setStatus("error");
        }
      } catch (e) {
        setStatus("error");
        console.error(e);
      }
    }
    fetchData();
  },[reloadKey])

  return <div className="profile">
    <div>
      <h2 className="fz-24 fw-b">사내 직원 사진첩</h2>
      <span className="fz-14 txt-gray01">TheCatAPI에서 사진을 불러옴 · 로딩 / 에러 / 성공 세 상태를 한 번에 하나만 표시</span>
    </div>
    <div className="d-flex flex-col g-16">

      {
        status === "loading" ?
        <div className="fz-13 txt-gray03">사진을 불러오는중 ...</div>
        :
        status === "success" ?
        <div className="d-flex justify-between align-center">
          <div className="fz-13 txt-gray01">
            불러온 사진 <span>{photos.length}</span>장
          </div>
          <button className="btn-close02 sm" onClick={() => setReloadKey(prev => prev + 1)}>새로고침</button>
        </div>
        : null
      }

      {
        status === "loading" ?
        <div className="d-flex g-16 f-wrap">
          {
            Array.from({ length: 8 }).map((_, i) => {
              return <Skeleton key={i} />
            })
          }
        </div>
        :
        status === "success" ?
        <div className="d-flex g-16 f-wrap">
          {
            photos.map((photo,idx) => {
              return <CatPhoto photo={photo} photoName={photoNames[idx]} key={photo.id}/>
            })
          }
        </div>
        :
        <div className="error">
          <div className="d-flex flex-col align-center g-6">
            <span className="fz-18 fw-b txt-gray03">사진을 불러오지 못했어요</span>
            <span className="fz-14 txt-gray02">네트워크 상태를 확인하고 다시 시도해 주세요</span>
          </div>
          <button className="btn-close02" onClick={() => setReloadKey(prev => prev + 1)}>다시 시도</button>
        </div>
      }

    </div>
  </div>
}

export default CatAlbum;