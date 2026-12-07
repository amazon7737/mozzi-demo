# Aphendo 체험 데모

Windows 바탕화면 안에서 Aphendo를 써 보는 14단계 클릭 데모예요. AI나 외부 API는 부르지 않아요. 앱 화면은 미리 찍어 둔 HTML이고, 쏘피의 답은 정해진 문장이에요.

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ 에 정적 파일
```

Vercel에서는 Framework Preset을 Vite로 두면 별도 설정 없이 배포돼요.

- 마지막 단계의 설치 폴더를 더블클릭하면 team-poem/aphendo 최신 릴리스의 `-setup.exe`를 바로 내려받아요. `VITE_DOWNLOAD_URL`을 주면 그 주소를 써요.
- 단계 내용은 `src/steps.js` 한 곳에 있어요.
- 앱 화면은 `public/app/`, 쏘피 창은 `public/sophie.html`, 메일과 공문은 `public/docs/`에 있어요. 메일과 공문은 가짜 문서예요.
- ← → 키로 단계를 넘길 수 있어요.

바탕화면, 작업표시줄, 브라우저 창은 [win11React](https://github.com/blueedgetechno/win11React)(CC0)의 화면을 그대로 옮겼어요. `src/win11.css`와 `src/w11-svg.js`는 그 화면에서 뽑은 CSS와 SVG이고, `public/img/`는 그 저장소의 이미지예요. 배경화면과 아이콘 일부는 Microsoft 그림이라 공개 배포 전에 확인이 필요해요.
