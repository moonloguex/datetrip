'use strict';
const icons={search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',bookmark:'<path d="M6 3h12v18l-6-4-6 4Z"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',back:'<path d="M20 12H4m6-6-6 6 6 6"/>',pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',up:'<path d="m6 15 6-6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',share:'<path d="M12 16V3m-5 5 5-5 5 5M5 13v8h14v-8"/>'};
Object.assign(icons,{
  map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  reset:'<path d="M4 4v6h6M4 10a8 8 0 1 1 1 7"/>',
  external:'<path d="M6 18 18 6M7 6h11v11"/>'
});
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${icons[n]||icons.arrow}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const recommended=[
  {
    "id": "recommended-seongsu",
    "title": "서울숲에서 붉은 벽돌 카페까지",
    "region": "성수",
    "tag": "감성 카페",
    "duration": "4시간",
    "image": "forest",
    "desc": "숲에서 숨을 고르고, 성수의 골목과 오래된 창고의 커피로 이어가는 오후.",
    "stops": [
      {
        "name": "서울숲",
        "kind": "산책 · 60분",
        "note": "서울숲역에서 시작해 나무 그늘을 따라 걸어요. 사진은 2013년에 촬영한 서울숲 모습입니다.",
        "location": {
          "id": "11331488",
          "name": "서울숲",
          "address": "서울 성동구 성수동1가 678-1",
          "x": 127.037617759165,
          "y": 37.5443222301513
        }
      },
      {
        "name": "서울숲카페거리",
        "kind": "골목 구경 · 40분",
        "note": "서울숲 북쪽의 서울숲길로 나와 작은 가게들을 구경해요. 특정 팝업 운영을 전제로 하지 않는 산책 구간입니다.",
        "location": {
          "id": "1780698606",
          "name": "서울숲카페거리",
          "address": "서울 성동구 성수동1가 668-11",
          "x": 127.043028992489,
          "y": 37.5464440372535
        }
      },
      {
        "name": "대림창고",
        "kind": "카페 · 60분",
        "note": "성수이로 78. 붉은 벽돌과 높은 천장이 인상적인 공간에서 쉬어가요. 방문 당일 운영과 대기는 매장 공식 채널에서 확인해주세요.",
        "location": {
          "id": "1128989913",
          "name": "성수동대림창고갤러리",
          "address": "서울 성동구 성수이로 78",
          "x": 127.05624815815919,
          "y": 37.54171994709006
        }
      }
    ],
    "legs": [
      {
        "mode": "도보",
        "minutes": "10"
      },
      {
        "mode": "도보",
        "minutes": "20"
      }
    ],
    "sources": [
      {
        "label": "Visit Seoul · 성수동 이야기",
        "url": "https://korean.visitseoul.net/editorspicks/Seongsu-dong/KONg9y9rs"
      },
      {
        "label": "한국관광공사 · 대림창고",
        "url": "https://access.visitkorea.or.kr/food/detail.do?cotId=db497b75-f1ce-47c1-a48c-20a8385e818b"
      },
      {
        "label": "대림창고 공식 인스타그램",
        "url": "https://www.instagram.com/daelimchanggo_gallery"
      },
      {
        "label": "사진 원본 · Christian Bolz",
        "url": "https://commons.wikimedia.org/wiki/File:Seoul_Forest_서울숲.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 4.0",
        "url": "https://creativecommons.org/licenses/by-sa/4.0/"
      }
    ],
    "sourceNote": "자료 확인: 2026.10.12 · 데이트립이 자료를 바탕으로 재구성한 추천 동선입니다. 이동 시간은 도보 계획용 추정치이며 대기 시간은 별도입니다. 대표·첫 장소 사진: Christian Bolz, 2013년 촬영. 크기 축소·JPEG 압축, CC BY-SA 4.0 적용. 촬영 시점과 현재 모습은 다를 수 있습니다."
  },
  {
    "id": "recommended-seochon",
    "title": "시장 한 입, 서촌의 느린 오르막",
    "region": "서촌",
    "tag": "가볍게 산책",
    "duration": "3시간",
    "image": "coffee",
    "desc": "통인시장의 먹거리에서 작은 미술관을 지나, 수성동계곡의 바위 풍경까지.",
    "stops": [
      {
        "name": "통인시장",
        "kind": "먹거리 · 50분",
        "note": "자하문로15길 18. 가볍게 먹고 산책을 시작해요. 도시락카페는 일반 점포와 운영일·시간이 다를 수 있어 방문 전 확인하세요. 사진은 2015년 통인시장 먹거리 모습입니다.",
        "location": {
          "id": "8128836",
          "name": "통인시장",
          "address": "서울 종로구 자하문로15길 18",
          "x": 126.96994796046572,
          "y": 37.580769707479256
        }
      },
      {
        "name": "종로구립 박노수미술관",
        "kind": "전시 · 50분",
        "note": "옥인1길 34. 주택과 정원이 어우러진 미술관을 천천히 둘러봐요. 전시 교체와 휴관 여부를 확인하고, 관람이 어렵다면 옥인길 산책으로 이어가세요.",
        "location": {
          "id": "21631695",
          "name": "종로구립 박노수미술관",
          "address": "서울 종로구 옥인1길 34",
          "x": 126.966783450397,
          "y": 37.5813184655898
        }
      },
      {
        "name": "수성동계곡",
        "kind": "산책 · 40분",
        "note": "옥인길을 따라 인왕산 아래 계곡으로 올라가요. 완만한 오르막이 있어 편한 신발을 추천해요. 비가 많이 온 날은 계곡 진입보다 주변 길 위주로 걸어요.",
        "location": {
          "id": "17990926",
          "name": "인왕산 수성동계곡",
          "address": "서울 종로구 옥인동 179-1",
          "x": 126.96290319667345,
          "y": 37.58224803630631
        }
      }
    ],
    "legs": [
      {
        "mode": "도보",
        "minutes": "10"
      },
      {
        "mode": "도보",
        "minutes": "10"
      }
    ],
    "sources": [
      {
        "label": "한국관광공사 · 서촌 골목 여행",
        "url": "https://korean.visitkorea.or.kr/detail/rem_detail.do?cotid=80e9ac2b-c4c8-473e-bd6d-6695e4411c23"
      },
      {
        "label": "서울시 · 통인시장에서 수성동계곡까지",
        "url": "https://mediahub.seoul.go.kr/archives/1195576"
      },
      {
        "label": "사진 원본 · Luvepoli",
        "url": "https://commons.wikimedia.org/wiki/File:Lunch_cafe_in_Tongin_Market.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 4.0",
        "url": "https://creativecommons.org/licenses/by-sa/4.0/"
      }
    ],
    "sourceNote": "자료 확인: 2026.10.12 · 데이트립이 자료를 바탕으로 재구성한 추천 동선입니다. 이동 시간은 도보 계획용 추정치이며 대기 시간은 별도입니다. 대표·첫 장소 사진: Luvepoli, 2015년 촬영. 크기 축소·JPEG 압축, CC BY-SA 4.0 적용. 촬영 시점과 현재 모습은 다를 수 있습니다."
  },
  {
    "id": "recommended-jeongdong",
    "title": "궁궐과 돌담, 그림이 있는 정동",
    "region": "정동",
    "tag": "문화 한 조각",
    "duration": "4시간",
    "image": "forest",
    "desc": "덕수궁의 고요한 마당을 거쳐 돌담길과 미술관으로 이어지는 도심 속 문화 산책.",
    "stops": [
      {
        "name": "덕수궁",
        "kind": "궁궐 산책 · 80분",
        "note": "시청역에서 만나 대한문으로 들어가요. 궁궐 마당과 건축을 둘러본 뒤 대한문으로 나와 돌담길로 향합니다. 입장·휴궁 정보는 공식 안내를 확인하세요. 사진은 2024년 4월 모습입니다.",
        "location": {
          "id": "10305191",
          "name": "덕수궁",
          "address": "서울 중구 세종대로 99",
          "x": 126.974894754989,
          "y": 37.5655638710672
        }
      },
      {
        "name": "덕수궁 돌담길",
        "kind": "산책 · 30분",
        "note": "대한문에서 정동길 방향으로 돌담을 따라 걸어요. 인물 사진을 찍을 때는 보행 동선을 비워두고, 잠시 멈춰 건물과 나무를 함께 담아보세요.",
        "location": {
          "id": "23209304",
          "name": "덕수궁돌담길",
          "address": "서울 중구 세종대로 지하 101",
          "x": 126.975664628917,
          "y": 37.564976582796
        }
      },
      {
        "name": "서울시립미술관 서소문본관",
        "kind": "전시 · 80분",
        "note": "덕수궁길 61. 관심 있는 전시 한두 개를 골라 여유롭게 관람해요. 일반적으로 월요일은 휴관이며 공휴일 예외가 있습니다. 전시별 요금·예약 여부는 공식 페이지를 확인하세요.",
        "location": {
          "id": "10507051",
          "name": "서울시립미술관 서소문본관",
          "address": "서울 중구 덕수궁길 61",
          "x": 126.9736988634857,
          "y": 37.56410579887691
        }
      }
    ],
    "legs": [
      {
        "mode": "도보",
        "minutes": "5"
      },
      {
        "mode": "도보",
        "minutes": "10"
      }
    ],
    "sources": [
      {
        "label": "서울시 · 정동 역사 산책",
        "url": "https://mediahub.seoul.go.kr/archives/1229139"
      },
      {
        "label": "덕수궁 공식 안내",
        "url": "https://royal.khs.go.kr/ROYAL/contents/menuInfo-dsg.do?grpCode=dsg"
      },
      {
        "label": "서울시립미술관 관람 안내",
        "url": "https://sema.seoul.go.kr/kr/visit/seosomun"
      },
      {
        "label": "사진 원본 · Mobius6",
        "url": "https://commons.wikimedia.org/wiki/File:Deoksugung_Palace_20240409_001.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY 4.0",
        "url": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "sourceNote": "자료 확인: 2026.10.12 · 데이트립이 자료를 바탕으로 재구성한 추천 동선입니다. 이동 시간은 도보 계획용 추정치이며 대기 시간은 별도입니다. 대표·첫 장소 사진: Mobius6, 2024년 촬영. 크기 축소·JPEG 압축, CC BY 4.0 적용. 촬영 시점과 현재 모습은 다를 수 있습니다."
  }
];
const coverCredits=new Map([
  [recommended[0],{url:'/assets/seoul-real.jpg',author:'Christian Bolz',year:2013,license:'CC BY-SA 4.0'}],
  [recommended[1],{url:'/assets/tongin-real.jpg',author:'Luvepoli',year:2015,license:'CC BY-SA 4.0'}],
  [recommended[2],{url:'/assets/deoksu-real.jpg',author:'Mobius6',year:2024,license:'CC BY 4.0'}],
]);
const samples=[...recommended,
{id:'seongsu-slow',title:'서두르지 않는 성수의 오후',region:'성수',tag:'감성 카페',duration:'4시간',desc:'커피 한 잔에서 시작해, 초록빛 산책으로 끝나는 하루.',image:'cafe',stops:[{name:'성수동 카페 거리',kind:'카페',note:'마음에 드는 카페에 들어가 오늘의 첫 커피를 골라요. 창가 자리에 앉아 잠시 쉬어도 좋아요.'},{name:'서울숲',kind:'산책',note:'정해진 길 없이 나무 그늘을 따라 걸어요. 함께 찍고 싶은 순간을 한 장 남겨보세요.'},{name:'뚝섬 한강공원',kind:'노을',note:'해 질 무렵 강변에 앉아 하루를 마무리해요. 돗자리와 가벼운 겉옷을 챙기면 좋아요.'}]},
{id:'yeonnam-walk',title:'골목마다, 연남의 작은 취향',region:'연남',tag:'가볍게 산책',duration:'3시간',desc:'작은 가게와 커피 향을 따라 걷는 느긋한 골목 여행.',image:'coffee',stops:[{name:'경의선숲길',kind:'산책',note:'숲길 벤치에서 만나 가볍게 산책을 시작해요.'},{name:'연남동 골목',kind:'구경',note:'눈길이 가는 작은 가게들을 천천히 둘러보세요.'},{name:'연남동 카페',kind:'카페',note:'오늘 발견한 것들을 이야기하며 쉬어가요.'}]},
{id:'seoul-forest',title:'초록 사이로 잠깐, 서울숲',region:'성수',tag:'자연 속으로',duration:'2시간',desc:'멀리 떠나지 않아도 괜찮은, 우리만의 작은 쉼표.',image:'forest',stops:[{name:'서울숲 입구',kind:'만남',note:'편한 신발을 신고 가볍게 만나요.'},{name:'서울숲 산책로',kind:'산책',note:'나무와 계절을 바라보며 천천히 걸어요.'},{name:'서울숲 주변 카페',kind:'카페',note:'산책 후 따뜻한 음료로 쉬어가요.'}]},
{id:'bukchon-art',title:'오래된 풍경, 새로운 이야기',region:'안국',tag:'문화 한 조각',duration:'4시간',desc:'전시와 오래된 골목 사이, 나란히 쌓이는 대화.',image:'coffee',stops:[{name:'국립현대미술관 서울',kind:'전시',note:'방문 전 공식 홈페이지에서 전시와 휴관일을 확인해요.'},{name:'삼청동 거리',kind:'산책',note:'마음에 드는 공간을 발견하며 천천히 걸어요.'},{name:'안국역 주변 카페',kind:'카페',note:'오늘 가장 기억에 남는 작품을 이야기해요.'}]},
{id:'hangang-evening',title:'노을을 기다리는 우리의 방식',region:'여의도',tag:'자연 속으로',duration:'3시간',desc:'강바람, 작은 피크닉, 그리고 길게 남는 저녁.',image:'water',stops:[{name:'여의도 한강공원',kind:'피크닉',note:'편히 앉을 자리와 가벼운 간식을 준비해요.'},{name:'한강 산책로',kind:'산책',note:'강을 따라 걸으며 물빛이 달라지는 순간을 기다려요.'},{name:'여의나루역',kind:'마무리',note:'한 정거장 더 걷고 싶다면 함께 다음 길을 정해보세요.'}]},
{id:'seochon-coffee',title:'비 오는 날엔, 서촌의 창가',region:'서촌',tag:'감성 카페',duration:'3시간',desc:'따뜻한 커피와 책 한 권이면 충분한 하루.',image:'cafe',stops:[{name:'서촌 책방',kind:'책방',note:'서로에게 읽어주고 싶은 문장 하나를 골라요.'},{name:'서촌 카페',kind:'카페',note:'창밖을 바라보며 여유롭게 쉬어가요.'},{name:'통인시장',kind:'먹거리',note:'방문 전 운영 여부를 확인하고 가벼운 먹거리를 함께 골라요.'}]}
];
// Device records remain independent of the signed-in library.
let member=null,libraryUnavailable=false,libraryBusy=false,shareView=null,routeNumber=0;
const online=/^https?:$/.test(location.protocol);
const previewHost=()=>location.hostname==='127.0.0.1'||location.hostname==='localhost';
const accountIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 6 0 0 1 16 0v2"/></svg>';
const cloudIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18a5 5 0 0 1-.5-10A7 7 0 0 1 19 9a4.5 4.5 0 1 1 0 9Z"/><path d="m9 12 2 2 4-4"/></svg>';
const authPath=(logout=false)=>'/' +(logout?'signout':'signin')+'-with-chatgpt?return_to='+encodeURIComponent('/'+(logout?'#mine':location.hash));
const draftPrefix=()=>member?'datetrip-draft:'+member.key+':':'datetrip-draft:';
const cloudPhoto=p=>typeof p==='string'&&/^\/api\/library\/(?:courses\/custom-[a-f0-9-]{36}|shared\/[a-f0-9]{32})\/photo\/(?:cover|[0-7])\?v=\d+$/.test(p);
async function libraryRequest(path='',method='GET',body){
  const headers={'Accept':'application/json'};
  if(method!=='GET'){
    if(!member)throw Error('로그인한 계정을 확인해 주세요.');
    headers['X-Datetrip-Account']=member.key;
    if(body)headers['Content-Type']='application/json';
  }
  let res,data;
  try{
    res=await fetch('/api/library'+path,{method,headers,body:body?JSON.stringify(body):undefined,
      cache:'no-store',signal:AbortSignal.timeout(!path&&method==='GET'?8000:25000)});
    data=await res.json();
  }catch{throw Error('연결을 확인한 뒤 다시 시도해 주세요.')}
  if(!res.ok)throw Object.assign(Error(data.error||'저장소에 연결할 수 없어요.'),{status:res.status});
  return data;
}
function showAccountButton(){
  const slot=document.querySelector('#account-access');
  if(!online||!slot)return;
  slot.innerHTML=member?`<button id="account-button" aria-label="내 계정">${accountIcon}<span>내 계정</span></button>`:
    libraryUnavailable?'<button data-reload>다시 연결</button>':`<a href="${esc(authPath())}" target="_top">${accountIcon}로그인</a>`;
  slot.querySelector('#account-button')?.addEventListener('click',showAccount);
  slot.querySelector('[data-reload]')?.addEventListener('click',()=>location.reload());
}
function localCandidates(){
  const data=readStore(courseKey,[]);
  const marks=readStore(bookmarkKey,[]);
  const local=Array.isArray(data)?data.filter(validCourse):[];
  const picks=samples.filter(c=>Array.isArray(marks)&&marks.includes(c.id)&&!saved.includes(c.id));
  return [...local,...picks];
}
function showAccount(){
  const dialog=document.querySelector('#account-dialog');
  dialog.innerHTML=`<button class="icon close" aria-label="닫기">${icon('close')}</button>
    <h2>${previewHost()?'미리보기 계정':'내 계정'}</h2>
    <p class="account-email">${esc(window.DateTripBeta?.profile.nickname||member.email)}</p>
    <div class="account-tally"><div>나의 코스<strong>${mine.length}개</strong></div><div>저장한 코스<strong>${saved.length}개</strong></div><div>공유 중<strong>${mine.filter(c=>c._share).length}개</strong></div></div>
    <p>${previewHost()?'로컬 테스트 계정입니다. 이 서버에서만 보관돼요.':'같은 ChatGPT 계정으로 로그인하면 다른 기기에서도 코스와 사진을 열 수 있어요.'}</p>
    <a class="button primary" href="#mine">나의 코스 보기</a>
    ${localCandidates().length?'<button class="button outline" data-bring>이 브라우저의 기록 가져오기</button>':''}
    <div class="support-links"><a href="#settings">계정 설정</a><a href="#places">저장한 장소</a><a href="#help">문의함</a>${window.DateTripBeta?.admin?'<a href="#manage">운영 관리</a>':''}</div>
    <a class="signout" href="${esc(authPath(true))}" target="_top">로그아웃</a>`;
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.querySelector('a.button').onclick=()=>dialog.close();
  const bring=dialog.querySelector('[data-bring]');
  if(bring)bring.onclick=()=>{dialog.close();showImports()};
  if(!dialog.open)dialog.showModal();
}
function accountPanel(){
  if(!online)return '';
  if(libraryUnavailable)return '<div class="library-panel"><p>계정에 연결할 수 없어 이 브라우저의 기록만 표시해요.</p><button class="button outline" data-connect>다시 연결</button></div>';
  if(!member)return `<div class="library-panel"><div><strong>이 브라우저에 보관 중</strong><p>로그인하면 원하는 코스를 계정에 복사하고 사진도 링크로 공유할 수 있어요.</p></div>
    <a class="button outline" href="${esc(authPath())}" target="_top">${previewHost()?'테스트 계정 로그인':'ChatGPT로 로그인'}</a></div>`;
  const local=localCandidates().length,live=mine.filter(c=>c._share).length;
  return `<div class="library-panel"><div><strong>${cloudIcon}${previewHost()?'미리보기 계정':'내 계정에 보관 중'}</strong>
    <p>나의 코스 ${mine.length}개 · 공유 중 ${live}개 · 저장한 코스 ${saved.length}개</p></div>
    ${local?`<button class="button outline" data-import-local>이 브라우저의 기록 ${local}개 살펴보기</button>`:'<button class="button outline" data-account>계정 관리</button>'}</div>`;
}
async function startLibrary(){
  if(!online){route();return}
  libraryBusy=true;
  // A fresh home visit can show public recommendations before we know whose library to use.
  const browseFirst=!location.hash&&!window.history?.state?.listing;
  if(browseFirst){
    home();
    updateNavigation();
  }else showLibraryLoading();
  try{
    const result=await libraryRequest();
    if(result.account){
      member=result.account;mine=result.courses;saved=result.saved;
    }
  }catch{libraryUnavailable=true}
  await window.DateTripBeta?.init();
  libraryBusy=false;
  if(browseFirst&&!location.hash&&document.querySelector('#search')){
    refreshLibrary();
    if(window.DateTripBeta?.featured&&document.querySelector('.quick-find')){
      document.querySelector('.quick-find').innerHTML='<span>추천 지역</span>'+window.DateTripBeta.featured.slice(0,3).map(c=>`<button data-near="${esc(c.region)}">${esc(c.region)}</button>`).join('');
    }
    showAccountButton();
    updateCount();
    updateFilters();
    renderCards();
  }else route();
  window.DateTripBeta?.resume();
  if(storageIssue)toast('브라우저 저장 내용을 읽을 수 없어요. 저장 설정을 확인해주세요.');
  else if(libraryUnavailable)toast('계정 연결을 확인할 수 없어 이 브라우저의 기록을 열었어요.');
}
function showLibraryLoading(){
  main.innerHTML='<div class="shell loading" role="status">코스를 불러오고 있어요…</div>';
}
let refreshSeq=0;
async function refreshMember(){
  if(libraryBusy||saving)return;
  const seq=++refreshSeq;
  try{
    const data=await libraryRequest();
    if(seq!==refreshSeq||saving)return;
    if(data.account?.key!==member?.key){keepDraft();location.reload();return}
    if(!member||mode==='create')return;
    mine=data.courses;saved=data.saved;syncBookmarks();
    if(Object.hasOwn(listingNames,mode)){
      renderCards();
      const panel=document.querySelector('.library-panel');
      if(panel)panel.outerHTML=accountPanel();
    }
    if(mode==='detail'&&!shared&&activeCourse?._revision){
      const current=mine.find(c=>c.id===activeCourse.id);
      if(current?._revision!==activeCourse._revision||current?._share!==activeCourse._share){
        document.querySelector('#share-dialog').close();route();
      }
    }
  }catch{if(member)toast('최신 내용을 확인하지 못했어요. 연결을 확인해 주세요.')}
}
function syncOtherTabs(){
  refreshSeq++;
  try{localStorage.setItem('datetrip-refresh',crypto.randomUUID())}catch{}
}
// Only retain photos for the draft currently being edited in this tab.
const editorPhotos=new WeakMap();
async function readCoursePhoto(path){
  const result=await fetch(path,{cache:'no-store',signal:AbortSignal.timeout(18000)});
  if(!result.ok)throw Object.assign(Error('사진을 불러오지 못했어요. 공유 상태를 확인하거나 코스를 다시 열어 주세요.'),{status:result.status});
  if(result.headers.get('content-type')!=='image/jpeg')throw Error('사진을 확인해 주세요.');
  const bytes=new Uint8Array(await result.arrayBuffer());
  const value='data:image/jpeg;base64,'+btoa(Array.from(bytes,b=>String.fromCharCode(b)).join(''));
  if(!validPhoto(value))throw Error('사진을 확인해 주세요.');
  return value;
}
function cacheEditorPhotos(owner){
  const paths=[owner,...owner.stops].map(s=>s.photo).filter(cloudPhoto);
  if(!paths.length)return;
  const cache=new Map(); // Key by original URL so photos follow reordered stops.
  editorPhotos.set(owner,cache);
  for(const path of new Set(paths)){
    readCoursePhoto(path).then(photo=>{
      if(draft!==owner)return;
      cache.set(path,photo);
      if(JSON.stringify(owner)!==draftStart)scheduleDraft();
    }).catch(()=>{if(draft===owner)cache.set(path,null)}).finally(()=>{
      if(draft!==owner)return;
      [owner,...owner.stops].forEach((s,i)=>{
        if(s.photo!==path)return;
        const key=i?'stop-'+(i-1):'cover';
        const slot=document.querySelector('#preview-'+key);
        if(slot)slot.innerHTML=photoPreview(s,key);
      });
    });
  }
}
function draftSnapshot(owner){
  const snapshot=structuredClone(owner), cache=editorPhotos.get(owner);
  if(cache)for(const target of [snapshot,...snapshot.stops]){
    if(cache.get(target.photo))target.photo=cache.get(target.photo);
  }
  return snapshot;
}

async function resolvePhotos(source,{copyDraft=false}={}){
  const course=structuredClone(source);
  delete course._share;delete course._revision;delete course._policy;
  const missing=[];
  await Promise.all([course,...course.stops].map(async (target,i)=>{
    if(!cloudPhoto(target.photo))return;
    try{target.photo=await readCoursePhoto(target.photo)}
    catch(error){
      if(error.status!==404||!copyDraft)throw error;
      missing[i]=i?i+'번째 장소 '+target.name:'대표 사진';
      delete target.photo;
    }
  }));
  if(missing.length){
    const labels=missing.filter(Boolean).join(', ');
    if(!confirm('이전 사진을 찾을 수 없어요.\n'+labels+'\n\n이 사진을 제외하고 새 사본을 저장할까요? 취소하면 사진을 다시 선택할 수 있어요.')){
      throw Error('초안을 유지했어요. 다음 사진을 다시 선택해 주세요. '+labels);
    }
  }
  return course;
}
async function putMemberCourse(course,revision=0,{expectedShare=null,copyDraft=false}={}){
  const ready=await resolvePhotos(course,{copyDraft});
  const result=await libraryRequest('/courses/'+encodeURIComponent(course.id),'PUT',{course:ready,revision,expectedShare});
  mine=[result.course,...mine.filter(c=>c.id!==course.id)];
  syncOtherTabs();
  return result.course;
}
async function changeBookmark(id,add){
  await libraryRequest('/bookmarks/'+encodeURIComponent(id),add?'PUT':'DELETE');
  saved=add?[...new Set([id,...saved])]:saved.filter(s=>s!==id);
  syncBookmarks();syncOtherTabs();
  if(mode==='saved')renderCards();
  const panel=document.querySelector('.library-panel');
  if(panel)panel.outerHTML=accountPanel();
}
async function copyToLibrary(source,bookmark=false){
  const copy=await resolvePhotos(source);
  copy.id='custom-'+crypto.randomUUID();
  if(member){
    await putMemberCourse(copy);
    if(bookmark){
      try{await changeBookmark(copy.id,true)}catch{return {id:copy.id,partial:true}}
    }
  }else{
    const ok=await updateLibrary(()=>{
      if(!storeCourse(copy))return false;
      if(bookmark&&!storeBookmarks([...saved,copy.id]))return 'copy-only';
      return true;
    });
    if(!ok)return null;
    syncBookmarks();return {id:copy.id,partial:ok==='copy-only'};
  }
  return {id:copy.id};
}
async function duplicateCourse(source,bookmark=false){
  const page=location.hash;
  try{
    const copy=await copyToLibrary(source,bookmark);
    if(!copy)return;
    if(location.hash===page){originList='mine';location.hash='trip/'+copy.id}
    toast(copy.partial?'사본은 저장했지만 북마크하지 못했어요.':'나의 코스에 새 사본을 저장했어요.');
  }catch(e){toast(e.message)}
}
function showImports(){
  if(!member)return;
  const dialog=document.querySelector('#account-dialog'),local=localCandidates();
  const marks=readStore(bookmarkKey,[]);
  dialog.innerHTML=`<button class="icon close" aria-label="닫기">${icon('close')}</button><h2>가져올 기록 선택</h2>
    <p>${esc(member.email)} 계정에 내 코스와 사진은 사본으로, 기본 코스는 북마크로 저장해요. 이 브라우저의 원본은 유지돼요.</p>
    <div class="device-list">${local.map((c,i)=>`<label><input type="checkbox" value="${i}"><img src="${esc(coursePhoto(c))}" alt=""><span>${esc(c.title)}<small>${esc(c.region)} · ${samples.includes(c)?'북마크':'코스 사본'}</small></span></label>`).join('')}</div>
    <p role="status"></p><button class="button primary" data-copy-local disabled>선택한 기록 가져오기</button>`;
  const submit=dialog.querySelector('[data-copy-local]'),close=dialog.querySelector('.close'),status=dialog.querySelector('[role=status]');
  const checks=[...dialog.querySelectorAll('input')];
  const count=()=>{submit.disabled=!checks.some(x=>x.checked&&!x.disabled)};
  close.onclick=()=>dialog.close();
  checks.forEach(x=>x.onchange=count);
  submit.onclick=async()=>{
    const selection=checks.filter(x=>x.checked&&!x.disabled);
    submit.disabled=close.disabled=true;
    const available=checks.filter(x=>!x.disabled);
    checks.forEach(x=>x.disabled=true);
    dialog.oncancel=e=>e.preventDefault();
    let done=0;
    for(const x of selection){
      const c=local[Number(x.value)];status.textContent=`${done+1}/${selection.length}개 가져오는 중…`;
      try{
        let result;
        if(samples.includes(c)){await changeBookmark(c.id,true);result={id:c.id}}
        else result=await copyToLibrary(c,Array.isArray(marks)&&marks.includes(c.id));
        if(!result)break;
        x.disabled=true;x.checked=false;done++;
        x.closest('label').querySelector('small').textContent=result.partial?'가져옴 · 북마크 실패':'가져옴';
      }catch(e){status.textContent=e.message;break}
    }
    if(done===selection.length)status.textContent=`${done}개를 계정에 저장했어요.`;
    available.forEach(x=>x.disabled=selection.slice(0,done).includes(x));
    dialog.oncancel=null;close.disabled=false;count();
    if(mode==='mine'||mode==='saved')home();
  };
  dialog.showModal();
}
async function openShared(token,turn){
  mode='detail';originList='explore';
  updateNavigation();
  document.title='공유 코스 — 데이트립';
  main.innerHTML='<div class="shell loading" role="status">공유 코스를 불러오고 있어요…</div>';
  try{
    if(!/^[a-f0-9]{32}$/.test(token)||!online)throw Error('이 사이트에서 열 수 없는 링크예요.');
    const result=await libraryRequest('/shared/'+token);
    if(turn!==routeNumber)return;
    shareView=token;shared=result.course;detail(shared);
    document.title=shared.title+' — 데이트립';
    main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
  }catch(e){
    if(turn!==routeNumber)return;
    document.title='공유 코스를 열 수 없어요 — 데이트립';
    main.innerHTML=`<div class="shell subpage"><div class="empty"><h1>공유 코스를 열 수 없어요</h1><p>${esc(e.message)}</p><a href="#" class="button primary">코스 둘러보기</a></div></div>`;
    main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
  }
}
function prepareDeviceShare(title,url){
  const send=document.querySelector('#device-share');
  const message=document.querySelector('#share-feedback');
  message.textContent=url&&previewHost()?'미리보기 링크는 이 기기에서만 열려요. 다른 기기로 보낼 때는 코스 파일을 이용해 주세요.':'';
  const data={title,url};
  let canSend=!!url&&!previewHost()&&typeof navigator!=='undefined'&&typeof navigator.share==='function';
  if(canSend&&navigator.canShare){
    try{canSend=navigator.canShare(data)}catch{canSend=false}
  }
  send.hidden=!canSend;
  send.onclick=canSend?async()=>{
    message.textContent='';
    send.disabled=true;
    try{
      await navigator.share(data);
    }catch(error){
      if(error.name!=='AbortError')message.textContent='공유 창을 열지 못했어요. 링크를 복사해 전달해 주세요.';
    }finally{send.disabled=false}
  }:null;
}
function showLinkOptions(c,token,canControl){
  const dialog=document.querySelector('#share-dialog'),field=document.querySelector('#share-url');
  const intro=document.querySelector('#share-intro'),note=document.querySelector('#share-photo-note');
  const copy=document.querySelector('#copy-link'),actions=document.querySelector('#link-actions');
  dialog.querySelector('h2').textContent=token?'코스 링크 공유':'공유 링크 만들기';
  intro.textContent=token?'이 사이트에 접근할 수 있는 사람은 링크로 사진, 메모, 위치와 이동 경로를 보고 사본을 저장할 수 있어요.':'링크를 만들면 사진과 메모, 위치가 함께 공유돼요. 링크를 받은 사람은 코스를 읽고 사본을 저장할 수 있어요.';
  note.textContent=canControl?'코스를 수정하거나 공유를 중지하면 기존 링크는 닫혀요. 이미 저장한 사본은 유지됩니다.':'받은 코스를 바꾸려면 먼저 사본으로 저장해 주세요.';
  field.value=token?location.origin+location.pathname+'#s/'+token:'';
  prepareDeviceShare(c.title,field.value);
  copy.hidden=field.hidden=document.querySelector('label[for="share-url"]').hidden=!token;
  document.querySelector('#export-course').onclick=()=>exportCourse(c);
  actions.innerHTML=canControl?`<button class="button ${token?'outline danger':'primary'}">${token?'공유 중지':'사진 포함 링크 만들기'}</button>`:'';
  const policy=c._policy;
  intro.textContent=token?(policy?`${policy.signed?'로그인 필요':'링크 보유자'} · 사진 ${policy.photos?'포함':'제외'} · 장소 메모 ${policy.notes?'포함':'제외'} · ${new Date(policy.expires).toLocaleString('ko-KR')} 만료`:'기존 링크 · 로그인 필요 · 사진과 메모 포함'):'장소, 주소, 할 일, 코스 소개와 경로를 공유해요. 사이트 접근 권한이 필요하며 상대방은 사본을 저장할 수 있어요.';
  if(canControl&&!token&&actions.insertAdjacentHTML){
    actions.insertAdjacentHTML('afterbegin','<fieldset class="sharing"><legend>공유 범위</legend><label><input type="checkbox" name="pics"> 사진 포함</label><label><input type="checkbox" name="notes"> 장소 메모 포함</label><label><input type="checkbox" name="login" checked> 로그인한 사람만</label><label>유효 기간 <select name="days"><option value="1">하루</option><option value="7" selected>7일</option><option value="30">30일</option></select></label></fieldset>');
    actions.querySelector('button').textContent='공유 링크 만들기';
  }
  const control=actions.querySelector('button');
  if(control)control.onclick=async()=>{
    if(token&&!confirm('공유를 중지할까요? 이 링크로는 코스와 사진을 다시 열 수 없어요.'))return;
    control.disabled=true;
    try{
      const data=await libraryRequest('/courses/'+c.id+'/share',token?'DELETE':'POST',{revision:c._revision,token,photos:!!actions.querySelector('[name=pics]')?.checked,notes:!!actions.querySelector('[name=notes]')?.checked,signed:actions.querySelector('[name=login]')?.checked!==false,days:Number(actions.querySelector('[name=days]')?.value)});
      if(!token)window.DateTripBeta?.track('share');
      mine=mine.map(x=>x.id===c.id?data.course:x);
      syncOtherTabs();
      if(activeCourse?.id===c.id&&!shared){
        activeCourse=data.course;
        const action=main.querySelector('[data-share]');
        if(action)action.innerHTML=icon('share')+(data.course._share?'공유 관리':'링크 공유');
      }
      if(dialog.open&&actions.contains(control)){
        if(token){dialog.close();toast('공유를 중지했어요.')}
        else showLinkOptions(data.course,data.course._share,true);
      }
    }catch(e){note.textContent=e.message;control.disabled=false}
  };
  if(!dialog.open)dialog.showModal();
}
async function saveMemberForm(course,base,copy){
  const editing=draft;
  const original=base&&!copy?JSON.parse(base):null;
  const revision=original?original._revision:0;
  try{
    let expectedShare=null;
    if(original){
      const {course:latest}=await libraryRequest('/courses/'+encodeURIComponent(course.id));
      if(draft!==editing)return false;
      if(latest._revision!==revision)throw Object.assign(Error('원본이 변경됐어요.'),{status:409});
      expectedShare=latest._share;
      if(expectedShare){
        const message=expectedShare===original._share?'변경 사항을 저장하면 이전 공유 링크가 닫혀요.':'편집 중에 새 공유 링크가 만들어졌어요. 저장하면 이 링크가 닫혀요.';
        if(!confirm(message+' 원본을 수정할까요?')){
          keepDraft();
          document.querySelector('#course-form').inert=false;
          showSaveChoice('공유 링크를 유지했어요. 변경 사항은 새 사본으로 보관할 수 있어요.','copy');
          return false;
        }
      }
    }
    await putMemberCourse(course,revision,{expectedShare,copyDraft:copy});
    return true;
  }catch(e){
    if(draft!==editing){toast(e.message);return false}
    document.querySelector('#course-form').inert=false;
    keepDraft();
    if(original&&(e.status===409||e.status===404)){
      showSaveChoice('다른 탭이나 기기에서 코스 또는 공유 상태가 바뀌었어요. 원본을 유지하고 작성한 내용을 사본으로 남길 수 있어요.','copy');
    }else showSaveChoice(e.message,copy&&!copyOnly?'copy':undefined);
    return false;
  }
}
async function removeMemberCourse(course){
  if(!confirm('“'+course.title+'” 코스와 사진을 계정에서 삭제할까요? 공유 링크도 닫히며 삭제한 내용은 복구할 수 없어요.'))return;
  try{
    await libraryRequest('/courses/'+course.id,'DELETE',{revision:course._revision});
    mine=mine.filter(x=>x.id!==course.id);saved=saved.filter(x=>x!==course.id);
    try{sessionStorage.removeItem(draftPrefix()+'edit:'+course.id)}catch{}
    syncOtherTabs();syncBookmarks();
    if(activeCourse===course)location.hash='mine';
    toast('계정에서 코스를 삭제했어요.');
  }catch(e){toast(e.message)}
}

let storageIssue=false;
function readStore(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{storageIssue=true;return fallback}}
const transportModes=['미정','도보','자전거','자동차','대중교통','택시'];
const validPhoto=p=>p==null||(typeof p==='string'&&p.length<=160000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(p));
const coursePhoto=c=>coverCredits.get(c)?.url||c.photo||`/assets/${c.image}.jpg`;
function validCourse(c){return c&&validPhoto(c.photo)&&(c.legs===undefined||(Array.isArray(c.legs)&&c.legs.length===c.stops?.length-1&&c.legs.every(l=>l&&transportModes.includes(l.mode)&&typeof l.minutes==='string'&&/^(|[1-9][0-9]{0,3})$/.test(l.minutes)&&Number(l.minutes)<=1440)))&&typeof c.id==='string'&&c.id.length<100&&typeof c.title==='string'&&c.title.length>0&&c.title.length<=70&&typeof c.region==='string'&&c.region.length<=30&&typeof c.desc==='string'&&c.desc.length<=250&&typeof c.tag==='string'&&c.tag.length<=30&&typeof c.duration==='string'&&c.duration.length<=30&&['cafe','coffee','forest','water'].includes(c.image)&&Array.isArray(c.stops)&&c.stops.length>=2&&c.stops.length<=8&&c.stops.every(s=>s&&validPhoto(s.photo)&&(s.location===undefined||(s.location&&typeof s.location.name==='string'&&s.location.name.length<=100&&typeof s.location.address==='string'&&s.location.address.length<=200&&Number.isFinite(s.location.x)&&Math.abs(s.location.x)<=180&&Number.isFinite(s.location.y)&&Math.abs(s.location.y)<=90))&&typeof s.name==='string'&&s.name.length>0&&s.name.length<=70&&typeof s.note==='string'&&s.note.length<=300&&typeof s.kind==='string'&&s.kind.length<=30)}
const courseKey='datetrip-courses', bookmarkKey='datetrip-saved';
let mine=[], saved=[], shared=null, mode='explore', category='전체', query='', region='전체 지역';
let draft=null, editBase=null, toastTimer;
const main=document.querySelector('main');
const allCourses=()=>[...mine,...samples].filter((c,i,a)=>a.findIndex(x=>x.id===c.id)===i);
function refreshLibrary(){
  if(member)return;
  storageIssue=false;
  const courses=readStore(courseKey,[]), bookmarks=readStore(bookmarkKey,[]);
  if(!Array.isArray(courses)||!courses.every(validCourse)||!Array.isArray(bookmarks)||!bookmarks.every(x=>typeof x==='string'))storageIssue=true;
  mine=Array.isArray(courses)?courses.filter(validCourse):[];
  saved=Array.isArray(bookmarks)?bookmarks.filter(x=>typeof x==='string'):[];
}
function persist(key,value){
  try{localStorage.setItem(key,JSON.stringify(value));return true}
  catch{toast('저장 공간을 확인해 주세요. 나의 코스에서 파일로 백업한 뒤 오래된 코스를 삭제할 수 있어요.');return false}
}
// Read and update under one origin-wide lock, including file imports and bookmarks.
async function updateLibrary(change){
  const write=()=>{
    refreshLibrary();
    if(storageIssue){toast('기존 기록을 읽지 못해 저장을 중단했어요. 브라우저 저장 설정을 확인해주세요.');return false}
    return change();
  };
  try{
    if(typeof navigator!=='undefined' && navigator.locks)return await navigator.locks.request('datetrip-library',write);
    return write();
  }catch{toast('저장소를 열 수 없어요. 잠시 후 다시 시도해주세요.');return false}
}
function storeCourse(course){
  const next=[course,...mine.filter(x=>x.id!==course.id)];
  if(!persist(courseKey,next))return false;
  mine=next;
  return true;
}
function storeBookmarks(next){
  if(!persist(bookmarkKey,next))return false;
  saved=next;
  return true;
}
function toast(msg){const el=document.querySelector('#toast');el.textContent=msg;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),3500)}
function updateCount(){document.querySelector('#saved-count').textContent=saved.length}
function syncBookmarks(){
  updateCount();
  document.querySelectorAll('[data-save]').forEach(b=>{
    if(b.hasAttribute('data-copy'))return;
    const on=saved.includes(b.dataset.save);
    b.setAttribute('aria-pressed',String(on));
    b.setAttribute('aria-label',b.dataset.title+' '+(on?'저장 취소':'저장'));
    if(b.classList.contains('detail-save'))b.innerHTML=icon('bookmark')+(on?'저장됨':'코스 저장');
  });
}
async function saveCourse(id){
  const incoming=shared?.id===id ? shared : null;
  const add=!saved.includes(id);
  const page=location.hash;
  if(incoming&&(shareView||member))return duplicateCourse(incoming,true);
  if(member){
    try{await changeBookmark(id,add);if(add)window.DateTripBeta?.track('save_course');toast(add?'계정에 저장했어요.':'저장을 취소했어요.')}
    catch(e){toast(e.message)}
    return;
  }
  let copy;
  const ok=await updateLibrary(()=>{
    if(incoming){
      copy={...incoming,id:'custom-'+crypto.randomUUID()};
      if(!storeCourse(copy))return false;
      if(!storeBookmarks([...saved,copy.id]))return 'copy-only';
      return true;
    }
    if(!allCourses().some(c=>c.id===id))return false;
    return storeBookmarks(add?[...new Set([...saved,id])]:saved.filter(x=>x!==id));
  });
  if(!ok)return;
  syncBookmarks();
  if(copy){
    if(location.hash===page)location.hash='trip/'+copy.id;
    toast(ok==='copy-only'?'사본은 나의 코스에 저장했지만 북마크하지 못했어요.':'나의 코스에 새 사본을 저장했어요.');
  }else{
    if(mode==='saved')renderCards();
    toast(add?'저장한 코스에 담았어요.':'저장을 취소했어요.');
  }
}
window.addEventListener('storage',e=>{
  if(online&&e.key==='datetrip-refresh'){refreshMember();return}
  if(member||libraryBusy)return;
  if(e.key!==null&&e.key!==courseKey&&e.key!==bookmarkKey)return;
  refreshLibrary();
  syncBookmarks();
  if(['explore','saved','mine'].includes(mode))renderCards();
});
const shortTags={'전체':'전체','가볍게 산책':'산책','감성 카페':'카페','자연 속으로':'자연','문화 한 조각':'문화'};
const listingNames={explore:'코스 발견',saved:'저장한 코스',mine:'나의 코스'};
const listState={};
let durationFilter='',showExamples=false,originList='explore',activeCourse=null;
const listHash=name=>name==='explore'?'#':'#'+name;
const isExample=c=>samples.includes(c)&&!recommended.includes(c);
function stopNames(c,limit=c.stops.length){
  const stops=c.stops.slice(0,limit).map(s=>`<span>${esc(s.name)}</span>`);
  if(c.stops.length>limit)stops.push(`<span>외 ${c.stops.length-limit}곳</span>`);
  return stops.join(icon('arrow'));
}
function card(c){
  const link='#trip/'+encodeURIComponent(c.id),on=saved.includes(c.id);
  const badge=isExample(c)?'예시 코스':mine.includes(c)?(c._share?'링크 공유 중':member?'나만 보기':'나의 코스'):'추천 코스';
  const modes=[...new Set((c.legs||[]).map(l=>l.mode))];
  const transport=c.stops.every(s=>s.location)&&modes.length&&!modes.includes('미정')?modes.join(' · '):'지도 미완성';
  return `<article class="card">
    <div class="card-cover">
      <a href="${link}" tabindex="-1" aria-hidden="true"><img src="${esc(coursePhoto(c))}" alt="" loading="lazy"></a>
      <button class="save" ${libraryBusy?'disabled':''} data-title="${esc(c.title)}" data-save="${esc(c.id)}" aria-label="${esc(c.title)} ${on?'저장 취소':'저장'}" aria-pressed="${on}">${icon('bookmark')}</button>
      <span class="location-label">${icon('pin')}${esc(c.region)}</span>
    </div>
    <div class="card-info"><span>${badge}</span> · ${esc(c.tag)}</div>
    <h3><a href="${link}">${esc(c.title)}</a></h3>
    <div class="route-line">${stopNames(c,3)}</div>
    <div class="card-bottom">${icon('clock')}${esc(c.duration)}<span>장소 ${c.stops.length}곳</span><span>${esc(transport)}</span></div>
  </article>`;
}
function matchesCourse(c){
  const haystack=[c.title,c.desc,c.tag,c.region,...c.stops.flatMap(s=>[s.name,s.kind,s.location?.address])].join(' ').toLowerCase().replace(/\s/g,'');
  return (category==='전체'||c.tag===category)&&(region==='전체 지역'||c.region===region)&&
    (!durationFilter||c.duration===durationFilter)&&query.toLowerCase().trim().split(/\s+/).every(word=>haystack.includes(word));
}
function emptyState(filtered){
  const title=filtered?'조건에 맞는 코스가 없어요':mode==='mine'?'아직 만든 코스가 없어요':'저장한 코스가 없어요';
  const hint=filtered?'검색어를 줄이거나 다른 조건으로 찾아보세요.':mode==='mine'?'좋아하는 장소를 두 곳 이상 골라 코스를 만들어 보세요.':'코스 사진의 북마크를 누르면 여기에 모여요.';
  return `<div class="empty"><h3>${title}</h3><p>${hint}</p>${filtered?'<button class="button outline" data-reset>검색 조건 초기화</button>':mode==='mine'?'<a class="button primary" href="#create">첫 코스 만들기</a>':'<a class="button outline" href="#">코스 둘러보기</a>'}</div>`;
}
function renderCards(){
  const pool=mode==='mine'?mine:mode==='saved'?allCourses().filter(c=>saved.includes(c.id)):[...(window.DateTripBeta?.featured||recommended),...mine,...samples.filter(isExample)];
  const filtered=!!(query.trim()||category!=='전체'||region!=='전체 지역'||durationFilter);
  const results=pool.filter(matchesCourse);
  const examples=mode==='explore'?results.filter(isExample):[];
  const primary=mode==='explore'?results.filter(c=>!isExample(c)):results;
  const expanded=filtered||showExamples;
  const count=primary.length+(expanded?examples.length:0);
  const extra=examples.length?`<div class="examples">
    ${filtered?'<h3>예시 코스</h3>':`<button class="button outline" data-examples aria-expanded="${expanded}" aria-controls="example-list">예시 코스 ${examples.length}개 ${expanded?'접기':'더 보기'} ${icon(expanded?'up':'down')}</button>`}
    <div id="example-list" ${expanded?'':'hidden'}><p class="note">코스 만들기를 위한 예시예요. 사진은 분위기 참고용이며 경로 지도는 제공되지 않아요.</p>
    <div class="cards">${expanded?examples.map(card).join(''):''}</div></div>
  </div>`:'';
  document.querySelector('#results').innerHTML=results.length?`<div class="cards">${primary.map(card).join('')}</div>${extra}`:emptyState(filtered);
  document.querySelector('#result-count').textContent=`${count}개`;
  document.querySelector('#clear-filters').hidden=!filtered;
  document.querySelector('#listing-title').textContent=filtered?'검색 결과':mode==='explore'&&!mine.length&&!expanded?'오늘의 추천 코스':'전체 코스';
  document.querySelector('#search-feedback').textContent=filtered?`검색 결과 ${count}개`:'';
}
function updateFilters(){
  const regionNames=[...new Set(['전체 지역',...allCourses().map(c=>c.region),region])];
  const times=[...new Set(['2시간','3시간','4시간','5시간','하루 종일',...allCourses().map(c=>c.duration),durationFilter])].filter(Boolean);
  document.querySelector('#region').innerHTML=regionNames.map(t=>`<option ${region===t?'selected':''}>${esc(t)}</option>`).join('');
  document.querySelector('#duration-filter').innerHTML='<option value="">모든 시간</option>'+times.map(t=>`<option ${durationFilter===t?'selected':''}>${esc(t)}</option>`).join('');
}
function home(){
  const discover=mode==='explore';
  const search=`<form role="search" class="search" id="find-course">
    ${icon('search')}<input type="search" id="search" aria-label="지역, 장소 또는 코스 검색" placeholder="지역, 장소, 코스 이름 검색" value="${esc(query)}" maxlength="100">
    <button class="button primary">검색</button></form><span id="search-feedback" class="sr-only" role="status"></span>`;
  const hero=discover?`<section class="hero"><div class="shell hero-inner">
    <img class="walk-art" src="/assets/seoul-walk.jpg" alt="" fetchpriority="high">
    <div class="hero-copy"><h1>오늘은 어디를<br>함께 걸을까요?</h1>
    ${search}<div class="quick-find"><span>추천 지역</span>${(window.DateTripBeta?.featured||recommended).slice(0,3).map(c=>`<button data-near="${esc(c.region)}">${esc(c.region)}</button>`).join('')}</div></div>
  </div></section>`:`<div class="shell library"><h1>${listingNames[mode]}</h1>${search}</div>`;
  main.innerHTML=`${hero}<section id="discover" tabindex="-1" class="shell discovery">
    ${discover?'':accountPanel()}${mode==='saved'||mode==='mine'?'<a class="button outline small places-link" href="#places">저장한 장소 보기</a>':''}
    <div class="section-heading"><h2><span id="listing-title"></span> <span id="result-count"></span></h2>
    <button id="clear-filters" data-reset hidden>${icon('reset')}초기화</button></div>
    <div class="filters"><div class="chips" role="group" aria-label="코스 분위기">
    ${['전체','가볍게 산책','감성 카페','자연 속으로','문화 한 조각'].map(t=>`<button class="chip" data-category="${t}" aria-label="${t}" aria-pressed="${category===t}"><span>${t}</span><span aria-hidden="true">${shortTags[t]}</span></button>`).join('')}</div>
    <div class="selects"><label>${icon('pin')}<select id="region" aria-label="지역 선택"></select></label>
    <label>${icon('clock')}<select id="duration-filter" aria-label="소요 시간"></select></label></div></div>
    ${mode==='mine'?'<details class="import-course"><summary>코스 파일 가져오기</summary><label for="import-course">데이트립에서 내보낸 JSON 파일을 선택하세요.</label><input id="import-course" type="file" accept=".json,application/json"></details>':''}
    <div id="results"></div>
    ${discover||online?'':'<p class="note">이 브라우저에 보관돼요. 다른 기기로 옮길 때는 코스 상세에서 사진 포함 파일을 내려받으세요.</p>'}
  </section>${discover?`<section class="shell invite"><div><h2>나만의 산책길을 기록해 보세요</h2><p>장소마다 사진과 메모를 더하고 함께 갈 사람에게 공유하세요.</p></div><a class="button outline" href="#create">코스 만들기 ${icon('arrow')}</a></section>`:''}`;
  updateFilters();
  renderCards();
  document.querySelector('#search').addEventListener('input',e=>{query=e.target.value;renderCards()});
  document.querySelector('#find-course').addEventListener('submit',e=>{e.preventDefault();window.DateTripBeta?.track(document.querySelector('#results .card')?'search':'no_results');jumpTo('discover')});
  document.querySelector('#region').addEventListener('change',e=>{region=e.target.value;renderCards()});
  document.querySelector('#duration-filter').addEventListener('change',e=>{durationFilter=e.target.value;renderCards()});
}
function jumpTo(id){
  const target=document.querySelector('#'+id);
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'start'});
}
function sourcePanel(c){
  if(!Array.isArray(c.sources))return '';
  const links=c.sources.slice(0,12).filter(x=>x&&typeof x.label==='string'&&typeof x.url==='string'&&/^https:\/\//.test(x.url));
  return `<details class="course-sources"><summary>코스와 사진 출처</summary><p>${esc(typeof c.sourceNote==='string'?c.sourceNote:'')}</p><div>${links.map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.label)} ${icon('external')}</a>`).join('')}</div></details>`;
}
function timelineStop(c,s,i){
  const leg=c.legs?.[i],placeId=s.location?.id;
  const href=typeof placeId==='string'&&/^\d+$/.test(placeId)?'https://place.map.kakao.com/'+placeId:'https://map.kakao.com/?q='+encodeURIComponent(s.location?.name||c.region+' '+s.name);
  return `<article class="stop">
    <span class="stop-number">${i+1}</span><h3>${esc(s.name)}</h3><span class="stop-kind">${esc(s.kind)}</span>
    ${s.photo&&s.photo!==c.photo?`<img class="stop-photo" src="${esc(s.photo)}" alt="${esc(s.name)} 사진" loading="lazy">`:''}
    ${s.note?`<p>${esc(s.note)}</p>`:''}
    <a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${icon('pin')}${esc(s.location?.address||'카카오맵에서 장소 검색')} ${icon('external')}</a>
    <button class="keep-place" data-keep="${i}">＋ 장소 저장</button>
    ${i<c.stops.length-1?`<div class="travel-summary" data-travel-summary="${i}">다음 장소까지 · ${esc(leg?.mode||'미정')}${leg?.minutes?` · 예상 약 ${esc(leg.minutes)}분`:''}</div>`:''}
  </article>`;
}
function detail(c){
  if(!c){notFound();return}
  activeCourse=c;
  window.DateTripBeta?.track('open_course');
  const credit=coverCredits.get(c),editable=!shared&&mine.includes(c),example=isExample(c);
  const hasMap=c.stops.some(s=>s.location)&&window.DateTripMaps;
  const mapReady=c.stops.every(s=>s.location)&&c.legs?.every(l=>l.mode!=='미정');
  const photoShare=!member&&!shareView&&!samples.includes(c)&&hasPhotos(c);
  const label=credit?'추천 코스':example?'예시 코스':shared?'공유받은 코스':'나의 코스';
  const attribution=credit?`${esc(c.stops[0].name)} · ${credit.author}, ${credit.year} · ${credit.license}`:c.photo?'등록한 대표 사진':'분위기 참고 사진';
  main.innerHTML=`<section class="shell subpage">
    <a class="back" href="${listHash(originList)}">${icon('back')}${listingNames[originList]}${originList==='explore'?'으로':'로'} 돌아가기</a>
    <div class="detail-grid">
      <div class="overview">
        <figure class="detail-photo"><img class="detail-image" src="${esc(coursePhoto(c))}" alt="${credit?esc(c.stops[0].name):c.photo?esc(c.title)+' 대표 사진':''}"><figcaption>${attribution}</figcaption></figure>
        <div class="detail-region">${icon('pin')}${esc(c.region)} <span>${label}</span></div>
        <h1 class="page-title" tabindex="-1" id="course-title">${esc(c.title)}</h1>
        <div class="route-line">${stopNames(c)}</div>
        <div class="detail-meta"><span>${icon('clock')} 체류 포함 ${esc(c.duration)}</span><span>장소 ${c.stops.length}곳</span><span>${esc(c.tag)}</span></div>
        <div class="detail-actions">
          <button class="button primary" data-add-plan>＋ 내 여행에 담기</button>
          ${hasMap?`<button class="button primary" data-jump="course-map-title">${icon('map')}${mapReady?'전체 지도 보기':'등록 위치 보기'}</button>`:''}
          <button class="button outline detail-save" data-title="${esc(c.title)}" data-save="${esc(c.id)}" ${shared?'data-copy':'aria-pressed="'+saved.includes(c.id)+'"'}>${icon('bookmark')}${shared?'사본으로 저장':saved.includes(c.id)?'저장됨':'코스 저장'}</button>
          <button class="button outline" data-share="${esc(c.id)}">${icon('share')}${photoShare?'링크 공유 · 사진 제외':c._share?'공유 관리':'링크 공유'}</button>
          ${photoShare?'<button class="button outline" data-export>사진 포함 파일</button>':''}
          ${editable?`<button class="button outline" data-edit="${esc(c.id)}">코스 수정</button>`:''}
        </div>
        <p class="lead">${esc(c.desc)}</p>
        ${!example&&!mapReady?'<p class="note">위치나 이동 수단이 빠져 있어 전체 경로를 표시할 수 없어요.</p>':''}
        ${example?'<p class="note">방문 순서를 보여주는 예시예요. 실제 위치와 이동 경로는 등록되지 않았어요.</p>':''}
        ${sourcePanel(c)}
        ${editable?'<details class="manage-course"><summary>코스 관리</summary><button class="button outline" data-duplicate>사본 만들기</button><button class="button outline" data-export>코스 파일 다운로드</button><button class="button outline danger" data-delete>이 코스 삭제</button></details>':''}
      </div>
      <div class="timeline"><h2 class="timeline-title" tabindex="-1" id="timeline-title">방문 순서</h2>
        ${c.stops.map((s,i)=>timelineStop(c,s,i)).join('')}
        <p class="note">이동 시간은 조회 시점에 따라 달라져요. 방문 전 운영 시간을 확인해 주세요.</p>
      </div>
    </div>
    ${!example&&window.DateTripMaps?window.DateTripMaps.block(c):''}
  </section>`;
  if(!example)window.DateTripMaps?.mount(c,editable);
}
async function deleteCourse(course){
  if(!course||shared||activeCourse!==course||samples.includes(course))return;
  if(member)return removeMemberCourse(course);
  if(!confirm('“'+course.title+'” 코스와 이 브라우저에 저장된 사진, 이 탭의 수정 초안을 삭제할까요? 삭제한 내용은 복구할 수 없어요.'))return;
  const ok=await updateLibrary(()=>{
    const current=mine.find(c=>c.id===course.id);
    if(JSON.stringify(current)!==JSON.stringify(course)){toast('코스가 변경됐어요. 다시 열어 확인해 주세요.');return false}
    const next=mine.filter(c=>c.id!==course.id);
    if(!persist(courseKey,next))return false;
    mine=next;
    if(saved.includes(course.id))storeBookmarks(saved.filter(id=>id!==course.id));
    return true;
  });
  if(!ok)return;
  try{sessionStorage.removeItem('datetrip-draft:edit:'+course.id)}catch{}
  if(activeCourse===course)location.hash='mine';
  toast('코스를 삭제했어요.');
}
function notFound(){main.innerHTML='<section class="shell subpage"><div class="empty"><h1>코스를 찾을 수 없어요</h1><p>링크가 올바른지 확인하거나 다른 코스를 발견해보세요.</p><a class="button primary" href="#">코스 둘러보기</a></div></section>'}
function newDraft(){return {id:'custom-'+crypto.randomUUID(),title:'',region:'',tag:'가볍게 산책',duration:'3시간',desc:'',image:'forest',legs:[{mode:'도보',minutes:''}],stops:[{name:'',kind:'산책',note:''},{name:'',kind:'카페',note:''}]}}
let draftKey='', draftTimer, draftStart, saving=false, draftWarning=false, copyOnly=false;
function keepDraft(){
  clearTimeout(draftTimer);
  if(!draft||!draftKey)return;
  if(JSON.stringify(draft)===draftStart){try{sessionStorage.removeItem(draftKey)}catch{}return}
  try{sessionStorage.setItem(draftKey,JSON.stringify({draft:draftSnapshot(draft),editBase}))}
  catch{
    // A photo snapshot may exceed the tab quota. Keep the entered text and photo references if possible.
    try{sessionStorage.setItem(draftKey,JSON.stringify({draft,editBase}))}catch{}
    if(!draftWarning){draftWarning=true;toast('임시 저장 공간이 부족해요. 이 화면을 닫기 전에 코스를 저장해주세요.')}
  }
}
function scheduleDraft(){
  clearTimeout(draftTimer);
  draftTimer=setTimeout(keepDraft,350);
}
window.addEventListener('pagehide',keepDraft);
function leaveEditor(){
  if(draft)keepDraft();
  draft=null;editBase=null;draftKey='';draftWarning=false;copyOnly=false;
}
function restoreDraft(key){
  try{return JSON.parse(sessionStorage.getItem(key))}catch{return null}
}
function editor(id){
  const source=id?mine.find(c=>c.id===id):null;
  const key=draftPrefix()+(id?'edit:'+id:'new');
  const savedDraft=restoreDraft(key);
  const pending=savedDraft?.draft?.stops?.length>=2&&savedDraft.draft.stops.length<=8&&
    (id?savedDraft.draft.id===id:savedDraft.editBase===null&&!allCourses().some(c=>c.id===savedDraft.draft.id))?savedDraft:null;
  if(id&&!source&&!pending){notFound();return}
  draftKey=key;
  editBase=pending?pending.editBase:source?JSON.stringify(source):null;
  draft=pending?pending.draft:source?structuredClone(source):newDraft();
  copyOnly=!!(id&&!source);
  if(member)cacheEditorPhotos(draft);
  draft.legs??=draft.stops.slice(1).map(()=>({mode:"미정",minutes:""}));draftStart=pending?null:JSON.stringify(draft);main.innerHTML=`<section class="shell subpage"><div class="editor"><a class="back" href="#mine">${icon('back')}나의 코스로 돌아가기</a><div class="editor-head"><h1 class="page-title">${copyOnly?'편집 초안 복구':source?'코스 수정 · '+esc(source.title):'코스 만들기'}</h1>${pending?`<p class="draft-notice" role="status">${copyOnly?'원본을 찾을 수 없어 이 탭의 초안을 열었어요. 새 사본으로만 저장할 수 있어요.':'이 탭에서 작성하던 내용을 불러왔어요.'} <button type="button" data-reset-draft>초안 지우기</button></p>`:''}<p class="lead">장소를 순서대로 검색해 선택하면 구간별 이동 경로가 한 지도에 표시돼요.</p></div><form id="course-form"><div class="field"><label for="title">코스 이름</label><input id="title" name="title" maxlength="70" required placeholder="예: 천천히 걷는 연남의 오후" value="${esc(draft.title)}"></div><div class="form-row"><div class="field"><label for="course-region">지역</label><input id="course-region" name="region" maxlength="30" required placeholder="예: 성수, 연남, 안국" value="${esc(draft.region)}"></div><div class="field"><label for="duration">예상 소요 시간</label><select id="duration" name="duration">${['2시간','3시간','4시간','5시간','하루 종일'].map(x=>`<option ${draft.duration===x?'selected':''}>${x}</option>`).join('')}</select></div></div><div class="form-row"><div class="field"><label for="tag">코스의 분위기</label><select id="tag" name="tag">${['가볍게 산책','감성 카페','자연 속으로','문화 한 조각'].map(x=>`<option ${draft.tag===x?'selected':''}>${x}</option>`).join('')}</select></div><div class="field"><label for="image">대표 사진이 없을 때</label><select id="image" name="image">${Object.entries({forest:'초록빛 산책',cafe:'따뜻한 실내',coffee:'골목의 카페',water:'물가의 풍경'}).map(([k,v])=>`<option value="${k}" ${draft.image===k?'selected':''}>${v}</option>`).join('')}</select></div></div><div class="field">${photoField(draft,"cover","코스 대표 사진")}</div><div class="field"><label for="desc">하루를 소개하는 한 문장</label><textarea id="desc" name="desc" maxlength="250" required placeholder="어떤 하루를 보낼 수 있는 코스인가요?">${esc(draft.desc)}</textarea></div><h2>방문할 장소 <span class="sample-tag">2–8곳</span></h2><p class="note">장소 이름을 입력하고 검색 결과에서 주소를 골라 주세요.</p><div class="progress"><span id="location-progress" role="status"></span><button type="button" data-missing>미선택 장소로 이동</button></div><div id="stop-fields"></div><button type="button" class="button outline" id="add-stop">${icon("plus")}장소 추가</button><p class="error" id="form-error" role="alert"></p><div id="save-options" hidden><button type="button" class="button outline" data-save-anyway>지도 미완성으로 저장</button><button type="button" class="button outline" data-save-copy>새 사본으로 저장</button></div><div class="form-footer"><p class="note">${member?'내 계정에 비공개로 저장돼요.<br>공유 링크는 저장한 후 만들 수 있어요.':'이 브라우저에 저장돼요.<br>다른 기기에서도 보려면 저장 후 계정으로 가져오세요.'}</p><button type="submit" class="button primary">${copyOnly?'새 사본으로 저장':source?'변경 저장':'코스 저장하기'}</button></div></form></div></section>`;renderStops();document.querySelector('#course-form').addEventListener('input',captureDraft);document.querySelector('#course-form').addEventListener('change',captureDraft);document.querySelector('#course-form').addEventListener('submit',e=>{e.preventDefault();submitCourse()});document.querySelector('#add-stop').addEventListener('click',()=>{if(photoJobs)return;captureDraft();if(draft.stops.length<8){draft.stops.push({name:'',kind:'산책',note:''});draft.legs.push({mode:'도보',minutes:''});renderStops();scheduleDraft();document.querySelector('#stop-fields .stop-editor:last-child input').focus()}})}
function showSaveChoice(message,action){
  document.querySelector('#form-error').textContent=message;
  const options=document.querySelector('#save-options');
  options.hidden=!action;
  options.querySelector('[data-save-anyway]').hidden=action!=='incomplete';
  options.querySelector('[data-save-copy]').hidden=action!=='copy';
  if(action)options.querySelector('button:not([hidden])').focus();
}
async function submitCourse({incomplete=false,copy=false}={}){
  const form=document.querySelector('#course-form');
  if(saving||!draft||!form.reportValidity())return;
  captureDraft();
  if(photoJobs){toast('사진 처리 후 저장해주세요.');return}
  copy=copy||copyOnly;
  const owner=draft, key=draftKey, base=editBase, course=draftSnapshot(draft);
  for(const name of ['title','region','desc'])course[name]=course[name].trim();
  for(const s of course.stops)s.name=s.name.trim();
  if(!course.region||!course.desc||!validCourse(member?withoutPhotos(course):course)){
    showSaveChoice('코스 이름, 지역, 소개와 각 장소 이름을 입력해주세요.');return
  }
  const missing=course.stops.filter(s=>!s.location).map(s=>s.name);
  const unset=course.legs.flatMap((leg,i)=>leg.mode==='미정'?[String(i+1)+' → '+(i+2)]:[]);
  if(!incomplete&&!copy&&(missing.length||unset.length)){
    showSaveChoice([missing.length?'위치 미선택 · '+missing.join(', '):'',unset.length?'이동 수단 미정 · '+unset.join(', '):'','전체 경로를 보려면 위 내용을 확인해주세요.'].filter(Boolean).join(' / '),'incomplete');return;
  }
  if(copy)course.id='custom-'+crypto.randomUUID();
  saving=true;
  const button=form.querySelector('[type=submit]');
  button.disabled=true;
  let conflict=false;
  const snapshot=JSON.stringify(owner);
  if(member)form.inert=true;
  const ok=member?await saveMemberForm(course,base,copy):await updateLibrary(()=>{
    if(draft!==owner||JSON.stringify(owner)!==snapshot)return false;
    const current=mine.find(c=>c.id===course.id);
    if(!copy&&(base!==null?JSON.stringify(current)!==base:!!current)){conflict=true;return false}
    return storeCourse(course);
  });
  saving=false;
  if(member)form.inert=false;
  if(button.isConnected)button.disabled=false;
  if(owner!==draft)return;
  if(conflict){showSaveChoice('다른 탭에서 이 코스가 변경됐어요. 지금 작성한 내용을 사본으로 저장하면 두 버전이 모두 남아요.','copy');return}
  if(!ok)return;
  if(JSON.stringify(owner)!==snapshot){toast('추가로 입력한 내용이 있어요. 다시 저장해주세요.');return}
  clearTimeout(draftTimer);
  try{sessionStorage.removeItem(key)}catch{}
  draft=null;editBase=null;draftKey='';copyOnly=false;
  location.hash='trip/'+encodeURIComponent(course.id);
  toast(copy?'새 사본을 저장했어요.':base?'변경 사항을 저장했어요.':'새로운 하루를 코스로 남겼어요.');
}
function updateProgress(){
  const count=draft.stops.filter(s=>s.location).length;
  document.querySelector('#location-progress').textContent='위치 '+count+'/'+draft.stops.length+'곳 확인';
  document.querySelector('[data-missing]').hidden=count===draft.stops.length;
}
function captureDraft(){
  const form=document.querySelector('#course-form');
  if(!form||!draft)return;
  for(const name of ['title','region','duration','tag','image','desc'])draft[name]=form.elements[name].value;
  document.querySelectorAll('.stop-editor').forEach((el,i)=>{
    const stop=draft.stops[i],name=el.querySelector('[data-field=name]').value;
    if(stop.name!==name){
      const wasLocated=!!stop.location;
      delete stop.location;
      document.querySelector('#place-current-'+i).textContent=wasLocated?'이름을 바꿨어요. 위치를 다시 선택해 주세요.':'';
      const options=document.querySelector('#place-options-'+i);options.searchToken=null;options.replaceChildren();
    }
    Object.assign(stop,{name,kind:el.querySelector('[data-field=kind]').value,note:el.querySelector('[data-field=note]').value});
  });
  draft.legs=Array.from(document.querySelectorAll('[data-leg]'),el=>({mode:el.querySelector('select').value,minutes:el.querySelector('input').value}));
  updateProgress();showSaveChoice('');scheduleDraft();
}
function renderStops(){
  updateProgress();showSaveChoice('');
  document.querySelector('#stop-fields').innerHTML=draft.stops.map((s,i)=>`
    <div class="stop-editor" data-index="${i}">
      <div class="stop-editor-head"><strong><span>${i+1}</span>${i===0?'출발 장소':i===draft.stops.length-1?'도착 장소':'경유 장소'}</strong>
        <div class="stop-controls">
          <button type="button" class="icon" data-move="-1" data-index="${i}" ${i===0?'disabled':''} aria-label="${i+1}번째 장소 위로">${icon('up')}</button>
          <button type="button" class="icon" data-move="1" data-index="${i}" ${i===draft.stops.length-1?'disabled':''} aria-label="${i+1}번째 장소 아래로">${icon('down')}</button>
          <button type="button" class="icon" data-remove="${i}" ${draft.stops.length<=2?'disabled':''} aria-label="${i+1}번째 장소 삭제">${icon('close')}</button>
        </div>
      </div>
      <div class="field place-field">
        <label for="stop-name-${i}">장소 이름</label>
        <div class="place-search"><input id="stop-name-${i}" data-field="name" value="${esc(s.name)}" required maxlength="70" placeholder="예: 서울숲" enterkeyhint="search" autocomplete="off" aria-describedby="place-current-${i}">
        <button type="button" class="button outline" data-locate-stop="${i}" aria-label="${i+1}번째 장소 검색">${icon('search')}검색</button></div>
        <p class="note current-place" id="place-current-${i}" role="status">${s.location?esc(s.location.name+' · '+s.location.address):''}</p>
        <div id="place-options-${i}" class="place-options" aria-live="polite"></div>
      </div>
      <div class="field"><label for="stop-kind-${i}">이곳에서 할 일</label><input id="stop-kind-${i}" data-field="kind" value="${esc(s.kind)}" maxlength="30" placeholder="산책, 식사, 전시 등"></div>
      <details class="extras" ${s.photo||s.note?'open':''}><summary>${icon('camera')}사진과 메모 <span>(선택)</span></summary>
        <div class="field">${photoField(s,'stop-'+i,'장소 사진')}</div>
        <div class="field"><label for="stop-note-${i}">우리만의 메모</label><textarea id="stop-note-${i}" data-field="note" maxlength="300" placeholder="추천 메뉴, 머물고 싶은 자리, 함께 하고 싶은 일">${esc(s.note)}</textarea></div>
      </details>
      ${i<draft.stops.length-1?`<fieldset class="travel-editor" data-leg="${i}"><legend>${i+1} → ${i+2}번째 장소 이동</legend><div class="form-row">
        <div><label for="travel-${i}">이동 수단</label><select id="travel-${i}">${transportModes.map(m=>`<option ${draft.legs[i]?.mode===m?'selected':''}>${m}</option>`).join('')}</select></div>
        <div><label for="minutes-${i}">예상 시간 (분, 선택)</label><input id="minutes-${i}" type="number" min="1" max="1440" step="1" value="${esc(draft.legs[i]?.minutes||'')}" placeholder="예: 15"></div>
      </div></fieldset>`:''}
    </div>`).join('');
  document.querySelector('#add-stop').disabled=draft.stops.length>=8;
}
// Legacy links remain readable for visitors with browser-only courses.
function encodeCourse(c){return btoa(Array.from(new TextEncoder().encode(JSON.stringify(c)),b=>String.fromCharCode(b)).join('')).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')}
const MAX_SHARE_LENGTH=18000;
function decodeCourse(data){if(data.length>MAX_SHARE_LENGTH)throw Error('Oversize course');const c=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(data.replaceAll('-','+').replaceAll('_','/')),x=>x.charCodeAt(0))));if(!validCourse(c))throw Error('Invalid course');return c}
function shareCourse(id){
  const c=shared?.id===id?shared:allCourses().find(x=>x.id===id);
  if(!c)return;
  if(shareView)return showLinkOptions(c,shareView,false);
  if(member&&!shared&&c._revision)return showLinkOptions(c,c._share,true);
  if(online){
    document.querySelector('#link-actions').replaceChildren();
    document.querySelector('#share-dialog h2').textContent='좋은 하루를 나눠요';
  }
  const fixed=!shared&&samples.includes(c);
  const url=new URL(location.href);
  url.search='';
  if(online&&!fixed&&!confirm('기기에서 만든 링크는 주소에 장소와 메모가 포함되며 만료나 철회가 불가능해요. 민감한 내용을 제거했나요? 취소 후 로그인하면 제한된 링크를 만들 수 있어요.'))return;
  const encoded=fixed?'':encodeCourse(withoutPhotos(c));
  const unavailable=encoded.length>MAX_SHARE_LENGTH||url.protocol==='file:';
  url.hash=fixed?'trip/'+encodeURIComponent(id):'shared/'+encoded;
  const field=document.querySelector('#share-url');
  const note=document.querySelector('#share-photo-note');
  document.querySelector('#export-course').onclick=()=>exportCourse(c);
  field.value=unavailable?'':url.href;
  prepareDeviceShare(c.title,field.value);
  field.hidden=document.querySelector('label[for="share-url"]').hidden=document.querySelector('#copy-link').hidden=unavailable;
  document.querySelector('#share-intro').textContent=unavailable?'코스 파일로 공유해주세요.':'장소 순서와 메모가 담긴 코스 링크예요.';
  note.textContent=unavailable?(url.protocol==='file:'?'이 파일의 주소는 다른 기기에서 열 수 없어요.':'내용이 길어 링크로 전달할 수 없어요.')+' 사진 포함 파일을 보내면 받는 사람이 나의 코스에서 가져올 수 있어요.':fixed?'이 코스의 고정 링크입니다. 같은 데이트립 사이트에서 사진과 함께 볼 수 있어요.':hasPhotos(c)?'링크에는 사진이 포함되지 않아요. 사진까지 전달하려면 코스 파일을 내려받아 공유해주세요.':'링크에는 장소 순서, 메모와 이동 정보가 포함됩니다.';
  document.querySelector('#share-dialog').showModal();
}
if(window.history)window.history.scrollRestoration='manual';
function rememberListing(cardId){
  if(!Object.hasOwn(listingNames,mode))return;
  const state={category,query,region,durationFilter,showExamples,top:window.scrollY||0,cardId};
  listState[mode]=state;
  window.history?.replaceState({listing:state},'');
}
function restoreListing(state={}){
  category=state.category||'전체'; query=state.query||''; region=state.region||'전체 지역';
  durationFilter=state.durationFilter||'';showExamples=!!state.showExamples;
}
main.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#trip/"]');
  if(link&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)rememberListing(decodeURIComponent(link.hash.slice(6)));
});
function updateNavigation(){
  const current=mode==='detail'?originList:mode;
  document.querySelectorAll('[data-nav]').forEach(a=>{
    const active=a.dataset.nav===current;
    a.classList.toggle('active',active);
    if(active)a.setAttribute('aria-current',mode==='detail'?'location':'page');
    else a.removeAttribute('aria-current');
  });
}
function route(){
  if(libraryBusy){showLibraryLoading();return}
  const turn=++routeNumber;
  shareView=null;showAccountButton();
  const previous=mode,hash=location.hash.slice(1),historyState=window.history?.state;
  const listing=Object.hasOwn(listingNames,previous);
  if(listing&&hash.startsWith('trip/')){
    originList=previous;
    if(!listState[previous]?.cardId)listState[previous]={category,region,query,durationFilter,showExamples,top:window.scrollY||0};
  }else if(previous==='create')originList='mine';
  leaveEditor();refreshLibrary();updateCount();
  shared=null;activeCourse=null;
  let restore;
  document.querySelector('#plan-dialog')?.close?.();
  if(window.DateTripBeta?.route(hash))return;
  if(hash==='plans'||hash.startsWith('plans/')){
    mode='plans';updateNavigation();document.title='내 여행 — 데이트립';
    showPlans(hash.split('/')[1],turn);window.scrollTo(0,0);return;
  }
  if(hash.startsWith('s/')){openShared(hash.slice(2),turn);return}
  if(hash==='create'||hash.startsWith('edit/')){
    mode='create';
    try{editor(hash==='create'?null:decodeURIComponent(hash.slice(5)))}catch{notFound()}
  }else if(hash.startsWith('trip/')||hash.startsWith('shared/')){
    mode='detail';
    if(historyState?.origin&&Object.hasOwn(listingNames,historyState.origin))originList=historyState.origin;
    if(hash.startsWith('shared/'))originList='explore';
    const from=historyState?.from||listState[originList];
    if(from)listState[originList]=from;
    window.history?.replaceState({origin:originList,from},'');
    try{
      if(hash.startsWith('shared/')){shared=decodeCourse(hash.slice(7));detail(shared)}
      else detail(allCourses().find(c=>c.id===decodeURIComponent(hash.slice(5))));
    }catch{notFound()}
  }else{
    mode=hash==='saved'?'saved':hash==='mine'?'mine':'explore';
    restore=historyState?.listing||(previous==='detail'&&mode===originList?listState[mode]:undefined);
    restoreListing(restore);
    home();
  }
  updateNavigation();
  document.title=(activeCourse?.title||(mode==='create'?(editBase?'코스 수정':'코스 만들기'):mode==='saved'?'저장한 코스':mode==='mine'?'나의 코스':'함께 걷고 싶은 하루'))+' — 데이트립';
  if(hash==='discover')jumpTo('discover');
  else{
    const focus=restore?.cardId?document.querySelector(`.card h3 a[href="#trip/${encodeURIComponent(restore.cardId)}"]`):null;
    (focus||main).focus?.({preventScroll:true});
    window.scrollTo({top:restore?.top||0,behavior:'instant'});
  }
}
function handleBrowseClick(b){
  if(b.hasAttribute('data-connect'))location.reload();
  if(b.hasAttribute('data-account'))showAccount();
  if(b.hasAttribute('data-import-local'))showImports();
  if(b.hasAttribute('data-duplicate')&&activeCourse){
    b.disabled=true;duplicateCourse(activeCourse).finally(()=>{b.disabled=false});
  }
  if(b.dataset.jump)jumpTo(b.dataset.jump);
  if(b.hasAttribute('data-export')&&activeCourse)exportCourse(activeCourse);
  if(b.hasAttribute('data-delete'))deleteCourse(activeCourse);
  if(b.hasAttribute('data-examples')){
    showExamples=!showExamples;
    renderCards();
    document.querySelector('[data-examples]').focus({preventScroll:true});
  }
  if(b.dataset.category){
    category=b.dataset.category;
    document.querySelectorAll('[data-category]').forEach(x=>x.setAttribute('aria-pressed',x===b));
    renderCards();
  }
  if(b.hasAttribute('data-reset')||b.dataset.near){
    restoreListing({region:b.dataset.near});
    home();jumpTo('discover');
  }
  if(b.hasAttribute('data-missing')&&draft){
    const i=draft.stops.findIndex(s=>!s.location);
    if(i!==-1)jumpTo('stop-name-'+i);
  }
}
main.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.save&&!b.disabled){b.disabled=true;saveCourse(b.dataset.save).finally(()=>{b.disabled=false})}if(b.dataset.share)shareCourse(b.dataset.share);if(b.dataset.edit)location.hash='edit/'+encodeURIComponent(b.dataset.edit);
if(b.hasAttribute('data-save-anyway'))submitCourse({incomplete:true});
if(b.hasAttribute('data-save-copy'))submitCourse({copy:true});
if(b.hasAttribute('data-reset-draft')&&confirm('저장하지 않은 초안을 지울까요?')){
  clearTimeout(draftTimer);try{sessionStorage.removeItem(draftKey)}catch{}
  draft=null;route();
}
handleBrowseClick(b);
if(b.dataset.move){if(photoJobs)return;captureDraft();const i=Number(b.dataset.index),j=i+Number(b.dataset.move);if(j>=0&&j<draft.stops.length){const before=[...draft.stops];[draft.stops[i],draft.stops[j]]=[draft.stops[j],draft.stops[i]];remapLegs(draft,before);renderStops();scheduleDraft();document.querySelector(`#stop-name-${j}`).focus()}}if(b.hasAttribute('data-remove')){if(photoJobs)return;captureDraft();if(draft.stops.length>2){const before=[...draft.stops];draft.stops.splice(Number(b.dataset.remove),1);remapLegs(draft,before);renderStops();scheduleDraft()}}});
let photoJobs=0;
function photoField(owner,key,label){
  return `<div class="upload">
    <label for="photo-${key}">${icon('camera')}${label} 선택<input id="photo-${key}" class="sr-only" type="file" accept="image/jpeg,image/png,image/webp" data-photo="${key}" aria-describedby="photo-help-${key}"></label>
    <span class="note" id="photo-help-${key}">JPG, PNG, WebP · 최대 10MB</span>
  </div><p class="photo-status" id="photo-status-${key}" role="status"></p><div id="preview-${key}">${photoPreview(owner,key)}</div>`;
}
function photoPreview(owner,key){
  if(!owner.photo)return '';
  const cache=editorPhotos.get(draft);
  const pending=cloudPhoto(owner.photo)&&cache&&!cache.has(owner.photo);
  const src=cache?.has(owner.photo)?cache.get(owner.photo):owner.photo;
  const preview=pending?'<span class="note">사진을 불러오고 있어요…</span>':src?
    `<img src="${esc(src)}" alt="등록한 사진 미리보기">`:
    '<span class="note">사진을 불러오지 못했어요. 사진을 다시 선택할 수 있어요.</span>';
  return `<div class="photo-preview">${preview}<button type="button" class="button outline small" data-clear-photo="${key}">사진 삭제</button></div>`;
}
async function compressPhoto(file){
  if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('JPG, PNG 또는 WebP 사진을 선택해 주세요.');
  if(file.size>10*1024*1024)throw Error('10MB 이하의 사진을 선택해 주세요.');
  if(!file.size)throw Error('내용이 없는 파일이에요. 다른 사진을 선택해 주세요.');
  const url=URL.createObjectURL(file),image=new Image();
  let canvas;
  try{
    image.src=url;
    try{await image.decode()}catch{throw Error('사진을 읽지 못했어요. 다른 JPG, PNG 또는 WebP 사진을 선택해 주세요.')}
    const width=image.naturalWidth,height=image.naturalHeight;
    if(!width||!height||width*height>40000000)throw Error('사진 해상도를 4천만 화소 이하로 줄여 주세요.');
    canvas=document.createElement('canvas');
    const context=canvas.getContext('2d');
    if(!context)throw Error('사진을 처리할 공간이 부족해요. 더 작은 사진을 선택해 주세요.');
    // Resize again before resorting to very low JPEG quality on detailed photos.
    for(const edge of [1000,760,540]){
      const scale=Math.min(1,edge/Math.max(width,height));
      canvas.width=Math.max(1,Math.round(width*scale));
      canvas.height=Math.max(1,Math.round(height*scale));
      context.fillStyle='#fff';
      context.fillRect(0,0,canvas.width,canvas.height);
      context.drawImage(image,0,0,canvas.width,canvas.height);
      for(const quality of [.82,.68,.5,.36]){
        const result=canvas.toDataURL('image/jpeg',quality);
        if(result&&validPhoto(result))return result;
      }
    }
    throw Error('사진을 압축하기 어려워요. 더 작은 사진을 선택해 주세요.');
  }finally{
    URL.revokeObjectURL(url);
    if(canvas)canvas.width=canvas.height=0;
  }
}
function remapLegs(c,before){const old=c.legs||[];c.legs=c.stops.slice(0,-1).map((stop,i)=>{const previous=before.findIndex((x,j)=>x===stop&&before[j+1]===c.stops[i+1]);return previous>=0?old[previous]||{mode:'미정',minutes:''}:{mode:'미정',minutes:''}});toast('연결이 바뀐 구간의 이동 수단을 다시 확인해주세요.')}
function hasPhotos(c){return !!c.photo||c.stops.some(s=>s.photo)}
function withoutPhotos(c){const clean=structuredClone(c);if(hasPhotos(c))clean.photosOmitted=true;delete clean.photo;clean.stops.forEach(s=>delete s.photo);return clean}
async function exportCourse(c){
  if(c._revision||shareView){
    try{c=await resolvePhotos(c)}catch(e){toast(e.message);return}
  }
  const credit=coverCredits.get(c);
  if(credit){
    try{
      const response=await fetch(credit.url);
      if(!response.ok)throw Error();
      const data=await response.arrayBuffer();
      const photo='data:image/jpeg;base64,'+btoa(Array.from(new Uint8Array(data),byte=>String.fromCharCode(byte)).join(''));
      if(!validPhoto(photo))throw Error();
      c=structuredClone(c);c.photo=photo;c.stops[0].photo=photo;
    }catch{toast('대표 사진을 불러오지 못했어요. 잠시 후 다시 내려받아 주세요.');return}
  }
  const url=URL.createObjectURL(new Blob([JSON.stringify({format:'datetrip-course-v1',course:c})],{type:'application/json'}));const link=document.createElement('a');link.href=url;link.download='datetrip-course.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
main.addEventListener('change',async e=>{
 const input=e.target;
 if(input.id==='import-course'){
  const file=input.files?.[0];if(!file)return;
  try{if(file.size>2000000)throw Error('2MB 이하의 데이트립 코스 파일을 선택해주세요.');const data=JSON.parse(await file.text());if(data.format!=='datetrip-course-v1'||!validCourse(data.course))throw Error('올바른 데이트립 코스 파일이 아닙니다.');const result=await copyToLibrary(data.course);if(!result)return;location.hash='trip/'+result.id;toast('사진과 이동 정보까지 가져왔어요.');}catch(error){toast(error instanceof SyntaxError?'코스 파일을 읽을 수 없어요. JSON 파일을 확인해주세요.':error.message)}return;
 }
 if(!input.dataset.photo||!input.files?.[0]||!draft)return;
 const key=input.dataset.photo,owner=draft,target=key==='cover'?draft:draft.stops[Number(key.slice(5))],file=input.files[0];
 if(photoJobs||!target){input.value='';return}
 const form=document.querySelector('#course-form');
 const status=document.querySelector('#photo-status-'+key);
 const controls=Array.from(form.querySelectorAll('input[data-photo],[data-clear-photo],[data-move],[data-remove],#add-stop,button[type=submit]')).filter(el=>!el.disabled);
 photoJobs++;
 controls.forEach(el=>el.disabled=true);
 status.textContent='사진을 준비하고 있어요…';
 status.classList.remove('error');
 try{
   const photo=await compressPhoto(file);
   if(draft!==owner||!form.isConnected)return;
   target.photo=photo;
   keepDraft();
   document.querySelector('#preview-'+key).innerHTML=photoPreview(target,key);
   status.textContent='사진을 등록했어요. 코스를 저장하면 보관됩니다.';
 }catch(error){
   if(draft!==owner)return;
   status.classList.add('error');
   status.textContent=error.message||'다른 사진을 선택해 주세요.';
 }finally{
   photoJobs--;
   input.value='';
   controls.forEach(el=>el.disabled=false);
 }
});
main.addEventListener('click',e=>{const button=e.target.closest('[data-clear-photo]');if(!button||!draft||photoJobs)return;const key=button.dataset.clearPhoto;document.querySelector('#photo-status-'+key).textContent='';const target=key==='cover'?draft:draft.stops[Number(key.slice(5))];delete target.photo;scheduleDraft();document.querySelector('#preview-'+key).innerHTML=''});
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView()});
document.querySelector('#close-share').addEventListener('click',()=>document.querySelector('#share-dialog').close());
document.querySelector('#copy-link').addEventListener('click',async()=>{
  const input=document.querySelector('#share-url');
  if(!input.value)return;
  try{
    await navigator.clipboard.writeText(input.value);
    document.querySelector('#share-dialog').close();
    toast('코스 링크를 복사했어요.');
  }catch{
    input.focus();input.select();
    document.querySelector('#share-feedback').textContent='링크를 선택했어요. 길게 누르거나 복사 단축키로 복사해 주세요.';
  }
});
window.addEventListener('hashchange',route);
if(online){
  window.addEventListener('pageshow',event=>{if(event.persisted)refreshMember()});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshMember()});
}
startLibrary();
if(!online&&storageIssue)toast('브라우저 저장 내용을 읽을 수 없어요. 저장 설정을 확인해주세요.');

main.addEventListener('keydown',e=>{
  if(e.key!=='Enter'||e.isComposing||e.keyCode===229||e.target.dataset.field!=='name')return;
  e.preventDefault();
  e.target.closest('.stop-editor').querySelector('[data-locate-stop]').click();
});
main.addEventListener('click',async e=>{
  const b=e.target.closest('[data-locate-stop]');
  if(!b||!draft||!window.DateTripMaps)return;
  captureDraft();
  const i=Number(b.dataset.locateStop),owner=draft,stop=draft.stops[i],name=stop.name;
  if(!name.trim()){toast('먼저 장소 이름을 입력해 주세요.');document.querySelector('#stop-name-'+i).focus();return}
  const options=document.querySelector('#place-options-'+i);
  const area=draft.region.trim();
  const q=area&&!name.includes(area)?area+' '+name.trim():name.trim();
  await window.DateTripMaps.choose(options,q.slice(0,100),p=>{
    if(draft!==owner||draft.stops[i]!==stop||stop.name!==name)return;
    stop.location=p;
    stop.name=p.name.length<=70?p.name:name.trim();
    document.querySelector('#stop-name-'+i).value=stop.name;
    document.querySelector('#place-current-'+i).textContent=p.name+' · '+p.address;
    options.searchToken=null;options.replaceChildren();
    updateProgress();showSaveChoice('');scheduleDraft();
    document.querySelector('#stop-kind-'+i).focus();
  },name.trim());
});
