import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Txt } from './common';
import { CkbScriptContext } from '../ckbScript';

describe('Soranî metin gösterimi', () => {
  it('varsayılan: Latin üstte, Arap harfli yazım altta', () => {
    const { container } = render(<Txt text="هەوا چۆنە؟" lang="ckb" />);
    expect(container.querySelector('ruby')?.firstChild?.textContent).toBe('Hewa çone?');
    expect(container.querySelector('rt')?.textContent).toBe('هەوا چۆنە؟');
  });

  it('blok öğede iki satır olarak gösterilir', () => {
    const { container } = render(<Txt as="p" text="من مامۆستام." lang="ckb" />);
    expect(container.querySelector('.ckb-latin')?.textContent).toBe('Min mamostam.');
    expect(container.querySelector('.ckb-arab')?.textContent).toBe('من مامۆستام.');
  });

  it('ayara göre yalnız Latin ya da yalnız Arap harfli', () => {
    const latin = render(<CkbScriptContext.Provider value="latin"><Txt text="باران" lang="ckb" /></CkbScriptContext.Provider>);
    expect(latin.container.textContent).toBe('baran');
    const arab = render(<CkbScriptContext.Provider value="arab"><Txt text="باران" lang="ckb" /></CkbScriptContext.Provider>);
    expect(arab.container.textContent).toBe('باران');
  });

  it('başka dillere dokunmaz', () => {
    const { container } = render(<Txt text="مرحبا" lang="ar" />);
    expect(container.textContent).toBe('مرحبا');
    expect(container.querySelector('ruby')).toBeNull();
  });
});
