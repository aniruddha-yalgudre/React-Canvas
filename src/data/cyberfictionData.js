import cfMintImg from '../assets/CF-mint.png';
import ryanFounderImg from '../assets/CyberFiction-Ryan.png';
import avatar01 from '../assets/CF-Avatar-01.png';
import avatar02 from '../assets/CF-Avatar-02.png';
import avatar03 from '../assets/CF-Avatar-03.png';
import avatar04 from '../assets/CF-Avatar-04.png';
import avatar05 from '../assets/CF-Avatar-05.png';
import avatar06 from '../assets/CF-Avatar-06.png';
import avatar07 from '../assets/CF-Avatar-07.png';
import avatar08 from '../assets/CF-Avatar-08.png';
import avatar09 from '../assets/CF-Avatar-09.png';
import avatar10 from '../assets/CF-Avatar-10.png';
import avatar11 from '../assets/CF-Avatar-11.png';
import avatar12 from '../assets/CF-Avatar-12.png';

export const CANVAS_CONFIG = {
  totalFrames: 469,
  getFramePath: (frameNumber) =>
    `/canvas/${String(frameNumber).padStart(4, '0')}.png`,
};

export const NAVBAR_DATA = {
  brandLead: 'cyber',
  brandTail: 'fiction*',
  navLinks: [
    { id: 'hero', label: 'Story' },
    { id: 'avatars', label: 'Avatars' },
    { id: 'roadmap', label: 'Road Map' },
    { id: 'community', label: 'Founder' },
  ],
  socials: [
    { id: 'twitter', label: 'Twitter', href: '#hero' },
    { id: 'discord', label: 'Discord', href: '#community' },
    { id: 'instagram', label: 'Instagram', href: '#avatars' },
  ],
};

export const HERO_DATA = {
  mintBadge: {
    image: cfMintImg,
    label: 'MINT SOLD OUT',
  },
  subtextEn:
    'CYBERFICTION AIMS TO BE A DECENTRALIZED COMMUNITY THAT CAN CREATE NEW VALUES AND PROFITS THROUGH PLAY IN THE VIRTUAL WORLD.',
  subtextKr:
    '사이버픽션은 가상 세계에서 놀이를 통해 새로운 가치와 이윤을 창 조할 수 있는 탈중 앙화 커뮤니티를 지향합니다.',
  scrollPrompt: '... Scroll to Read',
};

export const KEYWORD_DATA = {
  eyebrowLeft: 'CYBERFICTION / KEY WORD',
  headlineLeft: ['HAVE FUN', "LET'S PLAY", 'JUST BE TOGETHER'],
  headlineRight: ['MAKE A STORY', 'TAKE A CHANCE', 'BUILD AND OWNED'],
  eyebrowRight: '...AND MAINTAIN THE GOOD HUMANITY',
};

export const HAVE_FUN_DATA = {
  eyebrow: 'CYBERFICTION / HAVE FUN',
  headline: ["LET'S", 'HAVE FUN', 'TOGETHER'],
  bodyEn:
    "LET'S HAVE A BLAST! LET'S JUST THROW AWAY AGE, GENDER, REGION, STATUS, ETC., DON'T COMPETE, DON'T FIGHT, COOPERATE AND SHARE WITH EACH OTHER AND ENJOY IT TOGETHER! SO THAT YOU CAN STAND THERE IN THE NOT-TOO-DISTANT FUTURE AND DREAM OF ANOTHER NEW FUTURE",
  bodyKr:
    '신나게 한판 놀아보자! 나이, 성별, 지역, 지위 등은 그냥 던져버리고, 경쟁하지 않으며, 싸우지 않고, 서로 협력하고 공유하면서 우리 함께 즐겨보자! 멀지 않은 미래에 그곳에 서서, 또다른 새로운 미래를 꿈 꿀 수 있도록~',
};

export const PLAYGROUND_DATA = {
  bodyEn:
    'CYBERFIELD IS OUR PLAYGROUND! IT IS A DAZZLING BEACH IN THE SOUTH PACIFIC, A BLIZZARD OF HILLS IN THE ALPS, AND SOMETIMES SOMEWHERE ON THE MOON WHERE THE EARTH IS VISIBLE. WE CAN HAVE A PARTY THERE, EXPERIENCE ADVENTURES, AND ENJOY A QUIET REST. THE WORLD THAT CYBERFICTION WILL CREATE! WE WILL CREATE AND OWN.',
  bodyKr:
    '사이버 필드는 우리들의 놀이터! 그곳은 남태평양의 눈부신 해변이고, 알프스 산맥의눈보라치는 언덕이고, 때로는 지구가 보이는 달 그 어딘가 일 것이다. 우리는그곳에서 파티를 열고, 어드벤쳐를 경험하고, 조용한 휴식도 즐길 수 있겠지. 사이버픽션이 만들어갈 세상! 우리가 만들고 소유할 것이다.',
  eyebrow: 'CYBERFICTION / PLAYGROUND',
  headline: ['CYBERFIELD', 'IS OUR', 'PLAYGROUND'],
};

const AVATAR_ASSETS = [
  avatar01,
  avatar02,
  avatar03,
  avatar04,
  avatar05,
  avatar06,
  avatar07,
  avatar08,
  avatar09,
  avatar10,
  avatar11,
  avatar12,
];

export const AVATARS_DATA = {
  eyebrow: 'CYBERFICTION / AVATARS',
  headline: ["SO WE'LL START", 'WITH 10,000 DIGITAL AVATARS.'],
  bodyEn:
    'JOURNEY IS JUST BEGINNING, AND THE BEGINNING IS TO CREATE 10,000 DIGITAL AVATARS. THE CYBERFICTION AVATAR WILL BE A YOUNG, HEALTHY, AND PURE FIGURE WITH A FULL 3D CYBORG CONCEPT, AND WILL BE ANOTHER ME WHO CAN REPLACE ME AS AN ORGANISM THAT IS DISAPPEARING OVER TIME.',
  bodyKr:
    '우리의 여정은 이제 시작이고, 그 시작은 10,000개의 디지털 아바타를 창조하는 것이다. 사이버픽션 아바타는 풀 3디의 사이보그 컨셉으로 젊고 건강하며 순수한 모습으로,월의 흐름으로 소멸해 가는 유기체로서의 나를 대신할 수 있는 또 다른 내가 될 것이다',
  avatars: AVATAR_ASSETS.map((src, index) => ({
    id: `cf-avatar-${index + 1}`,
    src,
    alt: `CyberFiction 3D Cyborg Avatar #${String(index + 1).padStart(2, '0')}`,
    code: `#${String(index + 1).padStart(2, '0')}`,
  })),
};

export const ROADMAP_DATA = {
  title: 'ROAD MAP',
  subtitle: 'WE WILL MOVE FORWARD WITH THE COMMUNITY.',
  cards: [
    {
      id: 'roadmap-1',
      step: '01 /',
      title: 'LAUNCH OF OFFICIAL WEBSITE',
      descEn: 'CYBERFICTION OFFICIAL WEBSITE OPENED',
      descKr: '사이버픽션 공식 홈페이지 오픈',
    },
    {
      id: 'roadmap-2',
      step: '01 /',
      title: 'LAUNCH OF OFFICIAL WEBSITE',
      descEn: 'CYBERFICTION OFFICIAL WEBSITE OPENED',
      descKr: '사이버픽션 공식 홈페이지 오픈',
    },
    {
      id: 'roadmap-3',
      step: '01 /',
      title: 'LAUNCH OF OFFICIAL WEBSITE',
      descEn: 'CYBERFICTION OFFICIAL WEBSITE OPENED',
      descKr: '사이버픽션 공식 홈페이지 오픈',
    },
    {
      id: 'roadmap-4',
      step: '01 /',
      title: 'LAUNCH OF OFFICIAL WEBSITE',
      descEn: 'CYBERFICTION OFFICIAL WEBSITE OPENED',
      descKr: '사이버픽션 공식 홈페이지 오픈',
    },
    {
      id: 'roadmap-5',
      step: '01 /',
      title: 'LAUNCH OF OFFICIAL WEBSITE',
      descEn: 'CYBERFICTION OFFICIAL WEBSITE OPENED',
      descKr: '사이버픽션 공식 홈페이지 오픈',
    },
    {
      id: 'roadmap-6',
      step: '01 /',
      title: 'LAUNCH OF OFFICIAL WEBSITE',
      descEn: 'CYBERFICTION OFFICIAL WEBSITE OPENED',
      descKr: '사이버픽션 공식 홈페이지 오픈',
    },
  ],
};

export const COMMUNITY_DATA = {
  title: "WE'RE STILL ALONE,",
  subtitle: 'WE STARTED, BUT WE NEED THE HELP OF THE COMMUNITY.',
  marqueeText: 'CYBERFICTION* IS THE REAL STORY IN THE METAVERSE.',
  founder: {
    image: ryanFounderImg,
    name: 'RYAN JEONGYOEB HAN',
    role: 'FOUNDER / DREAMER / DESIGNER',
    quoteEn:
      'I WANT TO TAKE THE INITIATIVE IN EXPERIENCING THE TIME AND SPACE OF METAVERSE, WHICH COMPLETELY CAPTURES MY SPARKLING SPIRIT AWAY FROM THE DYING ORGANISM.',
    quoteKr:
      '소멸해가는 유기체에서 벗어나 반짝거리는 내 정신을 온전히 담아내는 메타버스란 시 공간을 주도적으로 경험하고 싶다.',
  },
};

export const OPERATIONS_TEAM_DATA = {
  eyebrow: 'CYBERFICTION / OPERATIONS TEAM',
  headline: [
    'SET YOUR OWN',
    'DIRECTION, PROJECT IDEAS, ACT,',
    'AND SHARE PERFORMANCE AND PROFITS.',
  ],
  bodyEn:
    'WE FORM AN OPERATIONAL TEAM THAT WILL LEAD TO COOPERATION AND ESTABLISH VALUE AND IDENTITY FOR THE WORLD WE WILL CREATE AND OWN. THE OPERATIONS TEAM WILL BE THE LEADING TEAM TO LEAD THE COMMUNITY, REFINE OUR THINKING, PLAN AND DECIDE.',
  bodyKr:
    '우리가 만들고 소유할 세상을 위해 협력을 이끌어 내고, 가치와 정체성을 확립해 나갈 운영팀을 구성합니다. 운영팀은 커뮤니티를 리드하고, 우리의 생각을 다듬고, 계획하고 결정 해 나갈 선도적 팀이 될 것입니다.',
};

export const OUTRO_DATA = {
  links: [
    { id: 'opensea', label: 'OPENSEA', href: '#hero' },
    { id: 'discord', label: 'DISCORD', href: '#community' },
    { id: 'twitter', label: 'TWITTER', href: '#hero' },
    { id: 'instagram', label: 'INSTAGRAM', href: '#avatars' },
  ],
  headline: ["LET'S HAVE FUN", 'TOGETHER'],
  copyright: '2023 © CYBERFICTION™',
};
