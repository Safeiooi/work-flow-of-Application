import { memo } from 'react'
import {
  licenses,
  licenseGroups,
  hotelTypes,
  sources,
  type License
} from '../data/workflow'

const facts: [string, string, string][] = [
  ['hotel', '60 ห้อง', 'ห้องพักตามโจทย์ ต่ำกว่าเกณฑ์ EIA ทั่วไปที่ 80 ห้อง'],
  ['restaurant', 'ห้องอาหาร', 'ยังไม่ทราบพื้นที่ ตัวอย่างใช้ 150 ตร.ม.'],
  ['spa', 'สปา', 'ตีความเป็นสปาเพื่อสุขภาพตาม base case']
]
const sourceLink = (id: string) => {
  const s = sources.find((x) => x[0] === id)
  return s ? (
    <a key={id} href={'#source-' + id} title={s[1]}>
      [{id}]
    </a>
  ) : null
}
export const Licenses = memo(function Licenses() {
  return (
    <>
      <section id="licenses" className="licenses">
        <div className="section-head">
          <div>
            <h2>ใบอนุญาตและหน่วยงาน</h2>
            <p>
              คำถามข้อ 1 · แยกสิ่งที่ต้องยื่น สิ่งที่ต้องตรวจก่อน และสิ่งที่ขึ้นกับเงื่อนไข
              ไม่นับว่าครบเพียงเพราะมีบริการสามอย่าง
            </p>
          </div>
        </div>
        <div className="case-facts">
          <img
            src="/assets/hotel/illustrations/hotel-campus.svg"
            width="800"
            height="480"
            alt="อาคารโรงแรมพร้อมห้องอาหารและสปาในโครงการเดียวกัน"
          />
          <ul>
            {facts.map(([icon, title, text]) => (
              <li key={title}>
                <img src={'/assets/hotel/icons/' + icon + '.svg'} width="28" height="28" alt="" />
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
            <li className="unknown">
              <strong>ยังไม่ทราบ</strong>
              <span>
                ที่ตั้ง พื้นที่ใช้สอยรวม สถานะอาคาร ห้องประชุม สถานบริการ และการขายสุรา
              </span>
            </li>
          </ul>
        </div>
        {(Object.keys(licenseGroups) as License['group'][]).map((group) => (
          <div className={'license-group ' + group} key={group}>
            <h3>{licenseGroups[group][0]}</h3>
            <p>{licenseGroups[group][1]}</p>
            <div className="license-table" role="table" aria-label={licenseGroups[group][0]}>
              <div role="row" className="license-row head">
                <span role="columnheader">รายการ</span>
                <span role="columnheader">หน่วยงานผู้รับผิดชอบ</span>
                <span role="columnheader">เงื่อนไขหรือผลเบื้องต้น</span>
              </div>
              {licenses
                .filter((l) => l.group === group)
                .map((l) => (
                  <div role="row" className="license-row" key={l.id}>
                    <span role="cell" className="license-name">
                      <img src={'/assets/hotel/icons/' + l.icon + '.svg'} width="22" height="22" alt="" />
                      <span>
                        <code>{l.id}</code>
                        {l.name}
                      </span>
                    </span>
                    <span role="cell">{l.agency}</span>
                    <span role="cell">
                      {l.condition} {l.sources.map(sourceLink)}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        ))}
        <div className="license-notes">
          <div>
            <h3>ประเภทโรงแรม [S1]</h3>
            <dl>
              {hotelTypes.map(([k, v]) => (
                <div key={k} className={k === 'ประเภท 2' ? 'current' : ''}>
                  <dt>
                    {k}
                    {k === 'ประเภท 2' && <small> ← base case</small>}
                  </dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="note">
              ถ้าข้อมูลไม่ตรงนิยามชัดเจน เช่น ไม่มีอาหารแต่มีห้องประชุม ระบบส่งให้เจ้าหน้าที่ตรวจ
              ไม่เดาประเภทเอง
            </p>
          </div>
          <div>
            <h3>บริบทนโยบาย [S7]</h3>
            <p>
              3 ธ.ค. 2569 ก.พ.ร. เผยแพร่ข่าวเห็นชอบหลักการร่างพระราชกฤษฎีกานำร่อง Super License
              สำหรับกิจการโรงแรม เป็นหลักฐานว่าการประสานหลายหน่วยงานเป็นปัญหาจริง
            </p>
            <p className="note">
              เป็นร่างและนโยบายที่เสนอ ยังไม่แปลว่าได้รับอนุญาตโดยปริยายหรือรวมใบอนุญาตแล้ว
              ต้องตรวจราชกิจจานุเบกษาฉบับล่าสุดก่อนอ้างว่ามีผล
            </p>
          </div>
        </div>
      </section>
    </>
  )
})
export const Sources = memo(function Sources() {
  return (
    <>
      <section id="sources" className="sources">
        <h2>แหล่งอ้างอิง</h2>
        <p>ลิงก์ตรวจเมื่อ 11 ธ.ค. 2569 ก่อนใช้งานจริงให้ตรวจฉบับและวันมีผลอีกครั้ง</p>
        <ol>
          {sources.map(([id, title, url]) => (
            <li key={id} id={'source-' + id}>
              <b>[{id}]</b> <a href={url}>{title}</a>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
})
