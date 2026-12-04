// 주제 15의 예제 데이터. 데모가 다른 슬라이드를 보지 않아도 되게 한곳에 둔다.
//
// 평점과 장르는 algorithm-code의 collaborativeFiltering.c ·
// contentBasedFiltering.c와 같다. 평점 0은 아직 안 본 칸이다. M7은 아무도
// 평가하지 않은 새 영화라 평점 행렬에는 없고 장르만 있다.

/** 사용자 A부터 E, 영화 M1부터 M6의 평점 */
export const RATINGS = [
  [5, 5, 0, 4, 2, 0],
  [5, 4, 5, 4, 3, 1],
  [4, 4, 4, 3, 1, 2],
  [1, 2, 1, 1, 4, 5],
  [4, 3, 4, 4, 5, 5],
];
export const USERS = ['A', 'B', 'C', 'D', 'E'];

/** 영화 M1부터 M7의 장르. 순서는 액션, 코미디, 드라마, SF */
export const FEATURES = [
  [1, 1, 0, 0],
  [1, 0, 1, 0],
  [1, 0, 0, 1],
  [1, 0, 0, 1],
  [0, 1, 1, 0],
  [0, 0, 1, 0],
  [1, 1, 0, 1],
];

export const GENRE_NAMES: Record<string, string[]> = {
  ko: ['액션', '코미디', '드라마', 'SF'],
  en: ['Action', 'Comedy', 'Drama', 'Sci-fi'],
  zh: ['动作', '喜剧', '剧情', '科幻'],
};

export const MOVIE_TITLES: Record<string, string[]> = {
  ko: ['범죄도시 4', 'F1 더 무비', '아바타: 불과 재', '스파이더맨: 브랜드 뉴 데이', '인사이드 아웃 2', '왕과 사는 남자', '어벤져스: 둠스데이'],
  en: [
    'The Roundup: Punishment',
    'F1 The Movie',
    'Avatar: Fire and Ash',
    'Spider-Man: Brand New Day',
    'Inside Out 2',
    "The King's Warden",
    'Avengers: Doomsday',
  ],
  zh: ['犯罪都市4', 'F1：狂飙飞车', '阿凡达：火与烬', '蜘蛛侠：崭新之日', '头脑特工队2', '与王同住的男人', '复仇者联盟5：毁灭之日'],
};
