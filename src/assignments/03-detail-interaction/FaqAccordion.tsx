import faqs from '../../../src/data/faqs.json';
import {useState} from "react";

function FaqAccordion () {
  const [openFaq, setOpenFaq] = useState("");
  return <div className="profile">
    <div>
      <h2 className="fz-24 fw-b">사내 FAQ</h2>
      <span className="fz-14 txt-gray01">질문을 누르면 답변이 펼쳐짐 · 열린 항목은 화살표가 위로</span>
    </div>

    <div className="d-flex flex-col g-12">
      {
        faqs.map(faq => {
          return <div className="faq" key={faq.id}>
            <div className="d-flex flex-col g-14">
              <div className="d-flex justify-between">
                <span className="fz-15 fw-b">{faq.question}</span>
                <button className="btn-toggle" onClick={() => setOpenFaq(openFaq === faq.id ? "" : faq.id)}>{openFaq === faq.id ? "△" : "▽"}</button>
              </div>

              {
                openFaq === faq.id ?
                <div className="d-flex flex-col g-14">
                  <div className="line"></div>
                  <span className="fz-14 txt-gray03">{faq.answer}</span>
                </div>
                : null
              }
            </div>
          </div>
        })
      }
    </div>

  </div>
}

export default FaqAccordion;