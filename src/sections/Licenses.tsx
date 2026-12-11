import { memo } from 'react'
import {
  licenses,
  licenseGroups,
  hotelTypes,
  sources,
  type License
} from '../data/workflow'

import { L } from '../lib/i18n'
const facts: [string, string, string][] = [
  ['hotel', L('60 ห้อง', '60 rooms'), L('ห้องพักตามโจทย์ ต่ำกว่าเกณฑ์ EIA ทั่วไปที่ 80 ห้อง', 'Rooms in the exercise, below the general EIA threshold of 80 rooms')],
  ['restaurant', L('ห้องอาหาร', 'Restaurant'), L('ยังไม่ทราบพื้นที่ ตัวอย่างใช้ 150 ตร.ม.', 'Floor area unknown; the example uses 150 sq m')],
  ['spa', L('สปา', 'Spa'), L('ตีความเป็นสปาเพื่อสุขภาพตาม base case', 'Read as a health spa, as in the base case')]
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
            <h2>{L('ใบอนุญาตและหน่วยงาน', 'Licenses and agencies')}</h2>
            <p>
              {L(
                'คำถามข้อ 1 · แยกสิ่งที่ต้องยื่น สิ่งที่ต้องตรวจก่อน และสิ่งที่ขึ้นกับเงื่อนไข ไม่นับว่าครบเพียงเพราะมีบริการสามอย่าง',
                'Question 1 · Separates what must be filed, what must be checked first and what depends on conditions. Having three services does not make the list complete.'
              )}
            </p>
          </div>
        </div>
        <div className="case-facts">
          <img
            src="/assets/hotel/illustrations/hotel-campus.svg"
            width="800"
            height="480"
            alt={L('อาคารโรงแรมพร้อมห้องอาหารและสปาในโครงการเดียวกัน', 'Hotel building with a restaurant and a spa in the same project')}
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
              <strong>{L('ยังไม่ทราบ', 'Unknown')}</strong>
              <span>
                {L(
                  'ที่ตั้ง พื้นที่ใช้สอยรวม สถานะอาคาร ห้องประชุม สถานบริการ และการขายสุรา',
                  'Location, total usable floor area, building status, meeting rooms, entertainment venue and liquor sales'
                )}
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
                <span role="columnheader">{L('รายการ', 'Item')}</span>
                <span role="columnheader">{L('หน่วยงานผู้รับผิดชอบ', 'Responsible agency')}</span>
                <span role="columnheader">{L('เงื่อนไขหรือผลเบื้องต้น', 'Condition or provisional result')}</span>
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
            <h3>{L('ประเภทโรงแรม', 'Hotel types')} [S1]</h3>
            <dl>
              {hotelTypes.map(([k, v], i) => (
                <div key={k} className={i === 1 ? 'current' : ''}>
                  <dt>
                    {k}
                    {i === 1 && <small> ← base case</small>}
                  </dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="note">
              {L(
                'ถ้าข้อมูลไม่ตรงนิยามชัดเจน เช่น ไม่มีอาหารแต่มีห้องประชุม ระบบส่งให้เจ้าหน้าที่ตรวจ ไม่เดาประเภทเอง',
                'If the details do not clearly fit a definition, such as meeting rooms but no food, the system sends the case to an officer instead of guessing the type.'
              )}
            </p>
          </div>
          <div>
            <h3>{L('บริบทนโยบาย', 'Policy context')} [S7]</h3>
            <p>
              {L(
                '3 ธ.ค. 2569 ก.พ.ร. เผยแพร่ข่าวเห็นชอบหลักการร่างพระราชกฤษฎีกานำร่อง Super License สำหรับกิจการโรงแรม เป็นหลักฐานว่าการประสานหลายหน่วยงานเป็นปัญหาจริง',
                'On 3 Dec 2026 the OPDC announced approval in principle of a draft pilot Royal Decree for a Super License for hotel businesses. It shows that coordinating many agencies is a real problem.'
              )}
            </p>
            <p className="note">
              {L(
                'เป็นร่างและนโยบายที่เสนอ ยังไม่แปลว่าได้รับอนุญาตโดยปริยายหรือรวมใบอนุญาตแล้ว ต้องตรวจราชกิจจานุเบกษาฉบับล่าสุดก่อนอ้างว่ามีผล',
                'It is a draft and a proposed policy. It does not mean permits are granted by default or that licenses are already merged. Check the latest Royal Gazette before saying it is in force.'
              )}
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
        <h2>{L('แหล่งอ้างอิง', 'Sources')}</h2>
        <p>{L('ลิงก์ตรวจเมื่อ 11 ธ.ค. 2569 ก่อนใช้งานจริงให้ตรวจฉบับและวันมีผลอีกครั้ง', 'Links checked on 11 Dec 2026. Before real use, check the version and effective date again. Most sources are in Thai.')}</p>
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
