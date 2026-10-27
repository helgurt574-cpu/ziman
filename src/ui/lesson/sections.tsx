import { useTranslation } from 'react-i18next';
import { useApp } from '../../state/AppContext';
import { AudioButton, LBlock, Recorder, Txt } from '../components/common';
import { GrammarTopicView, LetterCard, SentenceView, WordCard } from '../components/content';
import type { Course, Section } from '../../content/schema';

export function SectionView({ section, course }: { section: Exclude<Section, { type: 'exercises' }>; course: Course }) {
  const { t } = useTranslation();
  const { bundle } = useApp();
  const target = bundle.languages.get(course.target)!;
  const lexicon = bundle.lexicons.get(course.target);

  switch (section.type) {
    case 'review':
    case 'summary':
      return (
        <ul className={`points ${section.type}`}>
          {section.points.map((p, i) => <li key={i}><LBlock value={p} as="span" /></li>)}
        </ul>
      );
    case 'explanation':
      return (
        <div className="prose">
          {section.paragraphs.map((p, i) => <LBlock key={i} value={p} />)}
          {section.callout && <aside className="callout"><LBlock value={section.callout} as="span" /></aside>}
        </div>
      );
    case 'letters':
      return (
        <div className="letter-grid">
          {section.letters.map((l) => {
            const ch = target.alphabet.find((c) => c.id === l.letterId);
            return ch ? <LetterCard key={l.letterId} letter={ch} language={target} relation={l.relation} note={l.note} wordIds={l.words} /> : null;
          })}
        </div>
      );
    case 'word_anatomy':
      return (
        <div className="anatomy">
          <LBlock value={section.intro} />
          {section.words.map((w) => {
            const entry = lexicon?.get(w.entryId);
            if (!entry) return null;
            return (
              <div key={w.entryId} className="anatomy-row card">
                <div className="anatomy-letters" lang={target.code} dir={target.direction}>
                  {w.letters.map((id, i) => {
                    const ch = target.alphabet.find((c) => c.id === id)!;
                    return (
                      <span key={i} className="anatomy-letter">
                        <Txt text={ch.glyph} lang={target.code} className="tile static" />
                        <AudioButton text={ch.spoken ?? ch.name} lang={target.code} label={t('alphabet.playLetter', { letter: ch.glyph })} />
                      </span>
                    );
                  })}
                  <span className="anatomy-eq" aria-hidden="true">=</span>
                  <Txt text={entry.lemma} lang={target.code} className="anatomy-word" />
                  <AudioButton text={entry.lemma} lang={target.code} slowToggle />
                </div>
                {entry.translit && <span className="small muted" dir="ltr">{entry.translit}</span>}
                {w.note && <LBlock value={w.note} className="small" />}
              </div>
            );
          })}
        </div>
      );
    case 'vocabulary':
      return (
        <div className="word-grid">
          {section.words.map((w) => {
            const entry = lexicon?.get(w.entryId);
            return entry ? <WordCard key={w.entryId} entry={entry} lang={target.code} note={w.note} courseId={course.id} /> : null;
          })}
        </div>
      );
    case 'grammar': {
      const topic = course.grammarTopics.find((g) => g.id === section.topicId);
      return topic ? <GrammarTopicView topic={topic} targetLang={course.target} /> : null;
    }
    case 'sentences':
      return <div className="sentences">{section.sentences.map((s, i) => <SentenceView key={s.id} sentence={s} showLegend={i === 0} />)}</div>;
    case 'speaking':
      return (
        <div className="speaking">
          <LBlock value={section.intro} />
          {section.prompts.map((p, i) => (
            <div key={i} className="speak-row card">
              <div className="row gap">
                <Txt text={p.text} lang={p.lang} className="speak-text" />
                <AudioButton text={p.text} lang={p.lang} slowToggle />
              </div>
              <LBlock value={p.translation} className="small muted" />
              <Recorder />
            </div>
          ))}
        </div>
      );
  }
}
