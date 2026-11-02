import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Txt } from './common';
import { CkbScriptContext } from '../ckbScript';

describe('Soranî metin gösterimi', () => {
  it('varsayılan: Arap harfli asıl yazım önde, Latin okunuş altta', () => {
    const { container } = render(<Txt text="هەوا چۆنە؟" lang="ckb" />);
    expect(container.querySelector('ruby')?.firstChild?.textContent).toBe('هەوا چۆنە؟');
    expect(container.querySelector('ruby')?.getAttribute('dir')).toBe('rtl');
    expect(container.querySelector('rt')?.textContent).toBe('Hewa çone?');
  });

  it('varsayılan blok öğede: Arap harfli satır üstte, Latin okunuş altta', () => {
    const { container } = render(<Txt as="p" text="من مامۆستام." lang="ckb" />);
    expect(container.querySelector('p')?.getAttribute('dir')).toBe('rtl');
    expect(container.querySelector('.ckb-arab-main')?.textContent).toBe('من مامۆستام.');
    expect(container.querySelector('.ckb-latin-sub')?.textContent).toBe('Min mamostam.');
  });

  it('"Latin önde" ayarında Latin üstte, Arap harfli yazım altta', () => {
    const inline = render(<CkbScriptContext.Provider value="both"><Txt text="هەوا چۆنە؟" lang="ckb" /></CkbScriptContext.Provider>);
    expect(inline.container.querySelector('ruby')?.firstChild?.textContent).toBe('Hewa çone?');
    expect(inline.container.querySelector('rt')?.textContent).toBe('هەوا چۆنە؟');
    const block = render(<CkbScriptContext.Provider value="both"><Txt as="p" text="من مامۆستام." lang="ckb" /></CkbScriptContext.Provider>);
    expect(block.container.querySelector('.ckb-latin')?.textContent).toBe('Min mamostam.');
    expect(block.container.querySelector('.ckb-arab')?.textContent).toBe('من مامۆستام.');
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
