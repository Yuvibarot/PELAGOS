import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Expedition } from '../components/Expedition';
import { FieldArt } from '../components/FieldArt';
import { Icon } from '../components/Icon';
import { OceanCosmosScene } from '../components/OceanCosmosScene';
import { departments, getLesson, lessonIndex } from '../data/curriculum';

const collections = [
  { label: 'Ocean science', ids: ['D01', 'D02', 'D03', 'D13'] },
  { label: 'Technology', ids: ['D08', 'D14', 'D06', 'D10'] },
  { label: 'Beyond Earth', ids: ['D21', 'D22', 'D23', 'D05'] },
];

export function LandingPage() {
  const [group, setGroup] = useState(0);
  return <main className="landing-page">
    <Expedition />
    <section className="discover page-shell" aria-labelledby="discover-title">
      <div className="discover-heading">
        <div><span className="eyebrow">Academic departments</span><h2 id="discover-title">Find your field.</h2></div>
        <Link to="/departments">View all {departments.length} <Icon name="arrow-up-right" size={17} /></Link>
      </div>
      <div className="field-switch" role="group" aria-label="Explore subjects">
        {collections.map((item, i) => <button key={item.label} aria-pressed={group === i}
          onClick={() => setGroup(i)}>{item.label}</button>)}
      </div>
      <div className="field-grid" key={group}>
        {collections[group].ids.map((id) => <Link key={id} className="field-link" to={'/departments/' + id}>
          <FieldArt id={id} />
          <div><small>{id} · {lessonIndex.filter((lesson) => lesson.departmentId === id).length} lessons</small>
            <h3>{departments.find((dept) => dept.id === id)?.name}</h3></div>
          <Icon name="arrow-up-right" size={19} />
        </Link>)}
      </div>
    </section>
    <section className="echo-feature page-shell" aria-labelledby="echo-heading">
      <div><span className="eyebrow">Interactive lab · Echo sounding</span>
        <h2 id="echo-heading">How deep is the ocean here?</h2>
        <p>Move the seafloor and watch the echo time change. A sound pulse travels down to the bottom and back to the ship. How long would it take at twice the depth?</p>
        <Link to="/labs" className="text-link">Explore all {lessonIndex.reduce((count, lesson) => count + lesson.labs.length, 0)} lab activities <Icon name="arrow-up-right" size={17} /></Link>
      </div>
      <OceanCosmosScene />
    </section>
    <section className="discover page-shell" aria-labelledby="trail-title">
      <div className="discover-heading">
        <div><span className="eyebrow">A three-lesson introduction</span><h2 id="trail-title">From ship to chart.</h2></div>
        <Link to="/curriculum">All {lessonIndex.length} lessons <Icon name="arrow-up-right" size={17} /></Link>
      </div>
      {['D01-L1-M02-C01-L01', 'D06-L1-M01-C01-L01', 'D03-L1-M01-C01-L01'].map((id, i) => {
        const lesson = getLesson(id)!;
        return <Link to={'/lessons/' + id} key={id} className="trail-stop">
          <small>0{i + 1}</small><FieldArt id={id} /><strong>{lesson.title.en}</strong>
          <span>{lesson.estimatedMinutes} min</span><Icon name="arrow-up-right" size={18} />
        </Link>;
      })}
    </section>
  </main>;
}
