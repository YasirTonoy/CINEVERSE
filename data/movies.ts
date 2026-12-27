export type CastMember = {
  name: string;         // actor real name
  character: string;    // character name in movie
  photo: string;        // TMDB w185 image URL
};

export type Movie = {
  id: string;
  title: string;
  year: string;
  industry: string;
  genre: string;
  rating: string;
  description: string;
  poster: string;
  universe: string;
  universeOrder: number;
  relation: string;
  cast: CastMember[];
  trailerYoutubeId: string;
  trailerEmbedDisabled?: boolean; // true = rights holder blocks embedding; open in YouTube instead
};

export const movies: Movie[] = [
  {
    id: 'iron-man', title: 'Iron Man', year: '2008', industry: 'Hollywood',
    genre: 'Action · Sci-Fi', rating: '7.9',
    universe: 'Marvel Cinematic Universe', universeOrder: 1, relation: 'Phase 1 · Origin',
    trailerYoutubeId: '6Hx6TEqrzHU',
    poster: 'https://image.tmdb.org/t/p/w780/78lPtwv72eTNqFW9COBYI0dWDJa.jpg',
    description: 'After being held captive in an Afghan cave, billionaire engineer Tony Stark builds a high-tech suit of armor and becomes Iron Man.',
    cast: [
      { name: 'Robert Downey Jr.', character: 'Tony Stark / Iron Man', photo: 'https://image.tmdb.org/t/p/w185/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg' },
      { name: 'Gwyneth Paltrow', character: 'Pepper Potts', photo: 'https://image.tmdb.org/t/p/w185/fAgzNdFmMExhXqnbSHqwMkDIzrS.jpg' },
      { name: 'Terrence Howard', character: 'James Rhodes', photo: 'https://image.tmdb.org/t/p/w185/jFr2mqA9jfVLXiF7bMxEHkEWwNE.jpg' },
      { name: 'Jeff Bridges', character: 'Obadiah Stane', photo: 'https://image.tmdb.org/t/p/w185/3taOBaEFhEJHoGHQc1UPdHRnMnx.jpg' },
      { name: 'Shaun Toub', character: 'Ho Yinsen', photo: 'https://image.tmdb.org/t/p/w185/jCBzMiGv3a9cPkRLZqe7nIVuAz4.jpg' },
      { name: 'Clark Gregg', character: 'Agent Coulson', photo: 'https://image.tmdb.org/t/p/w185/1yT5sLR3Lm2ZbsNqkBkZtLqRPFG.jpg' },
    ],
  },
  {
    id: 'iron-man-2', title: 'Iron Man 2', year: '2010', industry: 'Hollywood',
    genre: 'Action · Sci-Fi', rating: '6.9',
    universe: 'Marvel Cinematic Universe', universeOrder: 3, relation: 'Phase 1 · Sequel',
    trailerYoutubeId: 'oOzuBOefL8I',
    poster: 'https://image.tmdb.org/t/p/w780/6WBeq4fCfn7AN0o21W9qNcRF2l9.jpg',
    description: 'Tony Stark faces pressure from the government, a jealous rival, and a vengeful Russian engineer with a grudge against the Stark family.',
    cast: [
      { name: 'Robert Downey Jr.', character: 'Tony Stark / Iron Man', photo: 'https://image.tmdb.org/t/p/w185/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg' },
      { name: 'Gwyneth Paltrow', character: 'Pepper Potts', photo: 'https://image.tmdb.org/t/p/w185/fAgzNdFmMExhXqnbSHqwMkDIzrS.jpg' },
      { name: 'Mickey Rourke', character: 'Ivan Vanko / Whiplash', photo: 'https://image.tmdb.org/t/p/w185/dHXeAXJHHwNi3UHfcSKCqgkdPJU.jpg' },
      { name: 'Don Cheadle', character: 'James Rhodes / War Machine', photo: 'https://image.tmdb.org/t/p/w185/9x8HnJOcpgvDzPT6BfI2PsDUBiE.jpg' },
      { name: 'Scarlett Johansson', character: 'Natasha Romanoff', photo: 'https://image.tmdb.org/t/p/w185/uj3hvjADnkNo4NZAan5frY8LSRH.jpg' },
      { name: 'Sam Rockwell', character: 'Justin Hammer', photo: 'https://image.tmdb.org/t/p/w185/j1H84gVlDFsADkEBMEFpWBwZX5H.jpg' },
    ],
  },
  {
    id: 'avengers', title: 'The Avengers', year: '2012', industry: 'Hollywood',
    genre: 'Action · Adventure', rating: '8.0',
    universe: 'Marvel Cinematic Universe', universeOrder: 6, relation: 'Phase 1 · Crossover',
    trailerYoutubeId: 'eOrNdBpGMv8',
    poster: 'https://image.tmdb.org/t/p/w780/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg',
    description: "Earth's mightiest heroes must come together to stop Loki and his alien army from enslaving humanity.",
    cast: [
      { name: 'Robert Downey Jr.', character: 'Tony Stark / Iron Man', photo: 'https://image.tmdb.org/t/p/w185/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg' },
      { name: 'Chris Evans', character: 'Steve Rogers / Captain America', photo: 'https://image.tmdb.org/t/p/w185/3bOGNsHlrswhyW79uvIHH1V43JI.jpg' },
      { name: 'Mark Ruffalo', character: 'Bruce Banner / Hulk', photo: 'https://image.tmdb.org/t/p/w185/9LtGHUKxBTwVBpBaMqN8bwkxFYt.jpg' },
      { name: 'Chris Hemsworth', character: 'Thor', photo: 'https://image.tmdb.org/t/p/w185/piQGHXAFGdEUZjKFkxfGlPSAjEQ.jpg' },
      { name: 'Scarlett Johansson', character: 'Natasha Romanoff / Black Widow', photo: 'https://image.tmdb.org/t/p/w185/uj3hvjADnkNo4NZAan5frY8LSRH.jpg' },
      { name: 'Jeremy Renner', character: 'Clint Barton / Hawkeye', photo: 'https://image.tmdb.org/t/p/w185/7bHCxqB4CLLlxFYF1SiMj8dHxpZ.jpg' },
      { name: 'Tom Hiddleston', character: 'Loki', photo: 'https://image.tmdb.org/t/p/w185/piwrjKnEGRJXJSfF7FAUzqcTwBx.jpg' },
    ],
  },
  {
    id: 'captain-america-winter-soldier',
    title: 'Captain America: The Winter Soldier', year: '2014', industry: 'Hollywood',
    genre: 'Action · Thriller', rating: '7.7',
    universe: 'Marvel Cinematic Universe', universeOrder: 9, relation: 'Phase 2 · Sequel',
    trailerYoutubeId: 'Zmd6qLxMlQA',
    poster: 'https://image.tmdb.org/t/p/w780/tVFRpFw3xTedgPGqxW0AOI8Qhh0.jpg',
    description: 'Steve Rogers struggles to embrace his role in the modern world while fighting alongside Natasha Romanoff and battling a new threat: the mysterious Winter Soldier.',
    cast: [
      { name: 'Chris Evans', character: 'Steve Rogers / Captain America', photo: 'https://image.tmdb.org/t/p/w185/3bOGNsHlrswhyW79uvIHH1V43JI.jpg' },
      { name: 'Scarlett Johansson', character: 'Natasha Romanoff', photo: 'https://image.tmdb.org/t/p/w185/uj3hvjADnkNo4NZAan5frY8LSRH.jpg' },
      { name: 'Sebastian Stan', character: 'Bucky Barnes / Winter Soldier', photo: 'https://image.tmdb.org/t/p/w185/nkbwLfTGrBqlFEDqE3nBPYNPb0P.jpg' },
      { name: 'Anthony Mackie', character: 'Sam Wilson / Falcon', photo: 'https://image.tmdb.org/t/p/w185/hJokJr2FBjF9HFdoEzh0DVVwjEz.jpg' },
      { name: 'Robert Redford', character: 'Alexander Pierce', photo: 'https://image.tmdb.org/t/p/w185/5mCUMhv4bfGfKHtJGZkICjSP5LI.jpg' },
      { name: 'Samuel L. Jackson', character: 'Nick Fury', photo: 'https://image.tmdb.org/t/p/w185/pE1pHmLiRMCOwtg4Mfmv2bHMlrh.jpg' },
    ],
  },
  {
    id: 'guardians',
    title: 'Guardians of the Galaxy', year: '2014', industry: 'Hollywood',
    genre: 'Action · Sci-Fi', rating: '8.0',
    universe: 'Marvel Cinematic Universe', universeOrder: 10, relation: 'Phase 2 · New team',
    trailerYoutubeId: 'd96cjJhvlMA',
    poster: 'https://image.tmdb.org/t/p/w780/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg',
    description: 'A group of intergalactic criminals must pull together to stop a fanatical warrior from gaining a devastating weapon and destroying the galaxy.',
    cast: [
      { name: 'Chris Pratt', character: 'Peter Quill / Star-Lord', photo: 'https://image.tmdb.org/t/p/w185/xbqSHDPCRFHMxWeBNH0LY3vlKsU.jpg' },
      { name: 'Zoe Saldaña', character: 'Gamora', photo: 'https://image.tmdb.org/t/p/w185/sWonpHOqMTECCGm6uVBjQMNcAgc.jpg' },
      { name: 'Dave Bautista', character: 'Drax the Destroyer', photo: 'https://image.tmdb.org/t/p/w185/aRfOuWwnk3ATJQ4U0KDjWmkH3Np.jpg' },
      { name: 'Vin Diesel', character: 'Groot (voice)', photo: 'https://image.tmdb.org/t/p/w185/8GXLgGQfGRW2CGg7w1BaR5P9fJG.jpg' },
      { name: 'Bradley Cooper', character: 'Rocket (voice)', photo: 'https://image.tmdb.org/t/p/w185/2PGcsONWVtOBxNbPRk0R4YX0VYn.jpg' },
      { name: 'Lee Pace', character: 'Ronan the Accuser', photo: 'https://image.tmdb.org/t/p/w185/eKJXiUdBHJwuOvDl6LHPH8e1UhK.jpg' },
    ],
  },
  {
    id: 'civil-war',
    title: 'Captain America: Civil War', year: '2016', industry: 'Hollywood',
    genre: 'Action · Drama', rating: '7.8',
    universe: 'Marvel Cinematic Universe', universeOrder: 13, relation: 'Phase 3 · Conflict',
    trailerYoutubeId: 'dKrVegVI0Us',
    poster: 'https://image.tmdb.org/t/p/w780/rAGiXaUfPzY7CDEyNKUofk3Kw2e.jpg',
    description: 'Political pressure mounts to install a system of accountability for the Avengers, fracturing the team into two opposing camps led by Tony Stark and Steve Rogers.',
    cast: [
      { name: 'Chris Evans', character: 'Steve Rogers / Captain America', photo: 'https://image.tmdb.org/t/p/w185/3bOGNsHlrswhyW79uvIHH1V43JI.jpg' },
      { name: 'Robert Downey Jr.', character: 'Tony Stark / Iron Man', photo: 'https://image.tmdb.org/t/p/w185/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg' },
      { name: 'Scarlett Johansson', character: 'Natasha Romanoff', photo: 'https://image.tmdb.org/t/p/w185/uj3hvjADnkNo4NZAan5frY8LSRH.jpg' },
      { name: 'Sebastian Stan', character: 'Bucky Barnes', photo: 'https://image.tmdb.org/t/p/w185/nkbwLfTGrBqlFEDqE3nBPYNPb0P.jpg' },
      { name: 'Chadwick Boseman', character: "T'Challa / Black Panther", photo: 'https://image.tmdb.org/t/p/w185/yeumMG9NCFVYkRobdnIEBrLgQjN.jpg' },
      { name: 'Tom Holland', character: 'Peter Parker / Spider-Man', photo: 'https://image.tmdb.org/t/p/w185/2LMGgivX3DKMKCKOPsMgXOfd7mE.jpg' },
      { name: 'Daniel Brühl', character: 'Helmut Zemo', photo: 'https://image.tmdb.org/t/p/w185/aaiatEcIrnCO98SRnBTqJLKQ1Nc.jpg' },
    ],
  },
  {
    id: 'black-panther',
    title: 'Black Panther', year: '2018', industry: 'Hollywood',
    genre: 'Action · Adventure', rating: '7.3',
    universe: 'Marvel Cinematic Universe', universeOrder: 16, relation: 'Phase 3 · Origin',
    trailerYoutubeId: 'xjDjIWPwcPU',
    poster: 'https://image.tmdb.org/t/p/w780/uxzzxijgPIY7slzFvMotPv8wjKA.jpg',
    description: "T'Challa returns home to the isolated, technologically advanced African nation of Wakanda to become king, but a powerful enemy from his past threatens his country.",
    cast: [
      { name: 'Chadwick Boseman', character: "T'Challa / Black Panther", photo: 'https://image.tmdb.org/t/p/w185/yeumMG9NCFVYkRobdnIEBrLgQjN.jpg' },
      { name: 'Michael B. Jordan', character: 'Erik Killmonger', photo: 'https://image.tmdb.org/t/p/w185/Ak5bmTupHJCplUrKKPAaegwZbEL.jpg' },
      { name: "Lupita Nyong'o", character: 'Nakia', photo: 'https://image.tmdb.org/t/p/w185/7suMzuvUdBdCL7rC4J1gNkZpnXx.jpg' },
      { name: 'Danai Gurira', character: 'Okoye', photo: 'https://image.tmdb.org/t/p/w185/fQVT4UkNEf2bDJSyeNHt4O0FHbV.jpg' },
      { name: 'Martin Freeman', character: 'Everett Ross', photo: 'https://image.tmdb.org/t/p/w185/vheNygJQCxTtFJJlRQRIpGvHCqp.jpg' },
      { name: 'Letitia Wright', character: 'Shuri', photo: 'https://image.tmdb.org/t/p/w185/mQ7RmKpBiJkpLADJi2j3XNIwX5H.jpg' },
    ],
  },
  {
    id: 'thor-ragnarok',
    title: 'Thor: Ragnarok', year: '2017', industry: 'Hollywood',
    genre: 'Action · Comedy', rating: '7.9',
    universe: 'Marvel Cinematic Universe', universeOrder: 15, relation: 'Phase 3 · Sequel',
    trailerYoutubeId: '2F1epIzP7KI',
    poster: 'https://image.tmdb.org/t/p/w780/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg',
    description: 'Imprisoned on the other side of the universe, Thor must race against time to prevent Ragnarok — the destruction of Asgard — at the hands of the powerful Hela.',
    cast: [
      { name: 'Chris Hemsworth', character: 'Thor', photo: 'https://image.tmdb.org/t/p/w185/piQGHXAFGdEUZjKFkxfGlPSAjEQ.jpg' },
      { name: 'Tom Hiddleston', character: 'Loki', photo: 'https://image.tmdb.org/t/p/w185/piwrjKnEGRJXJSfF7FAAUzqcTwBx.jpg' },
      { name: 'Cate Blanchett', character: 'Hela', photo: 'https://image.tmdb.org/t/p/w185/h0mELsHE4WwYfhJI4gKGjwDJyc2.jpg' },
      { name: 'Idris Elba', character: 'Heimdall', photo: 'https://image.tmdb.org/t/p/w185/sJsUJJjxVFkMjBz4bRtRcqGT5Xt.jpg' },
      { name: 'Jeff Goldblum', character: 'Grandmaster', photo: 'https://image.tmdb.org/t/p/w185/tFhPTKBSuTl8aPgRwjKoHilLUoN.jpg' },
      { name: 'Tessa Thompson', character: 'Valkyrie', photo: 'https://image.tmdb.org/t/p/w185/pGBiEoMijPDKNiXPMzFfz6fJVmV.jpg' },
      { name: 'Mark Ruffalo', character: 'Bruce Banner / Hulk', photo: 'https://image.tmdb.org/t/p/w185/9LtGHUKxBTwVBpBaMqN8bwkxFYt.jpg' },
    ],
  },
  {
    id: 'infinity-war',
    title: 'Avengers: Infinity War', year: '2018', industry: 'Hollywood',
    genre: 'Action · Sci-Fi', rating: '8.4',
    universe: 'Marvel Cinematic Universe', universeOrder: 17, relation: 'Phase 3 · Crossover',
    trailerYoutubeId: 'QwievZ1Tx-8',
    poster: 'https://image.tmdb.org/t/p/w780/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg',
    description: 'The Avengers and their allies must sacrifice everything to stop the powerful Thanos before he uses the Infinity Stones to wipe out half of all life in the universe.',
    cast: [
      { name: 'Robert Downey Jr.', character: 'Tony Stark / Iron Man', photo: 'https://image.tmdb.org/t/p/w185/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg' },
      { name: 'Chris Hemsworth', character: 'Thor', photo: 'https://image.tmdb.org/t/p/w185/piQGHXAFGdEUZjKFkxfGlPSAjEQ.jpg' },
      { name: 'Mark Ruffalo', character: 'Bruce Banner / Hulk', photo: 'https://image.tmdb.org/t/p/w185/9LtGHUKxBTwVBpBaMqN8bwkxFYt.jpg' },
      { name: 'Josh Brolin', character: 'Thanos', photo: 'https://image.tmdb.org/t/p/w185/dDVz19F5lc5GMPK72m3vNUfFqSx.jpg' },
      { name: 'Chris Evans', character: 'Steve Rogers / Captain America', photo: 'https://image.tmdb.org/t/p/w185/3bOGNsHlrswhyW79uvIHH1V43JI.jpg' },
      { name: 'Zoe Saldaña', character: 'Gamora', photo: 'https://image.tmdb.org/t/p/w185/sWonpHOqMTECCGm6uVBjQMNcAgc.jpg' },
      { name: 'Benedict Cumberbatch', character: 'Doctor Strange', photo: 'https://image.tmdb.org/t/p/w185/nvOoM6FAsBrAMFvD4L39CbVWXFr.jpg' },
    ],
  },
  {
    id: 'endgame',
    title: 'Avengers: Endgame', year: '2019', industry: 'Hollywood',
    genre: 'Action · Sci-Fi', rating: '8.4',
    universe: 'Marvel Cinematic Universe', universeOrder: 18, relation: 'Phase 3 · Finale',
    trailerYoutubeId: 'Z8S-b7DfnIY',
    poster: 'https://image.tmdb.org/t/p/w780/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    description: "After the devastating events of Infinity War, the surviving Avengers assemble once more in a desperate attempt to reverse Thanos's actions and restore balance to the universe.",
    cast: [
      { name: 'Robert Downey Jr.', character: 'Tony Stark / Iron Man', photo: 'https://image.tmdb.org/t/p/w185/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg' },
      { name: 'Chris Evans', character: 'Steve Rogers / Captain America', photo: 'https://image.tmdb.org/t/p/w185/3bOGNsHlrswhyW79uvIHH1V43JI.jpg' },
      { name: 'Mark Ruffalo', character: 'Bruce Banner / Hulk', photo: 'https://image.tmdb.org/t/p/w185/9LtGHUKxBTwVBpBaMqN8bwkxFYt.jpg' },
      { name: 'Chris Hemsworth', character: 'Thor', photo: 'https://image.tmdb.org/t/p/w185/piQGHXAFGdEUZjKFkxfGlPSAjEQ.jpg' },
      { name: 'Scarlett Johansson', character: 'Natasha Romanoff', photo: 'https://image.tmdb.org/t/p/w185/uj3hvjADnkNo4NZAan5frY8LSRH.jpg' },
      { name: 'Josh Brolin', character: 'Thanos', photo: 'https://image.tmdb.org/t/p/w185/dDVz19F5lc5GMPK72m3vNUfFqSx.jpg' },
      { name: 'Brie Larson', character: 'Carol Danvers / Captain Marvel', photo: 'https://image.tmdb.org/t/p/w185/wQPOxl33HCTbFGMQxWwIe7PQvOC.jpg' },
    ],
  },
  {
    id: 'spider-man-nwh',
    title: 'Spider-Man: No Way Home', year: '2021', industry: 'Hollywood',
    genre: 'Action · Sci-Fi', rating: '8.2',
    universe: 'Marvel Cinematic Universe', universeOrder: 27, relation: 'Phase 4 · Multiverse',
    trailerYoutubeId: 'RVAapC7Ke6E',
    poster: 'https://image.tmdb.org/t/p/w780/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
    description: "Peter Parker asks Doctor Strange for help after his identity as Spider-Man is revealed, inadvertently tearing open the multiverse.",
    cast: [
      { name: 'Tom Holland', character: 'Peter Parker / Spider-Man', photo: 'https://image.tmdb.org/t/p/w185/2LMGgivX3DKMKCKOPsMgXOfd7mE.jpg' },
      { name: 'Zendaya', character: 'MJ', photo: 'https://image.tmdb.org/t/p/w185/sSmCmsIKbSFQMtNBpwDHnEJaBKT.jpg' },
      { name: 'Benedict Cumberbatch', character: 'Doctor Strange', photo: 'https://image.tmdb.org/t/p/w185/nvOoM6FAsBrAMFvD4L39CbVWXFr.jpg' },
      { name: 'Jamie Foxx', character: 'Electro', photo: 'https://image.tmdb.org/t/p/w185/3OmMdXBUqrD9WTkMUpNNfSqXz0A.jpg' },
      { name: 'Alfred Molina', character: 'Doctor Octopus', photo: 'https://image.tmdb.org/t/p/w185/1PmEsGvqoTLQCGU1MVVCJSmz8vF.jpg' },
      { name: 'Willem Dafoe', character: 'Green Goblin', photo: 'https://image.tmdb.org/t/p/w185/oCGRWBkMzwMi0r5PAU6JOfSMFYV.jpg' },
    ],
  },
  {
    id: 'dune-part-one', title: 'Dune: Part One', year: '2021', industry: 'Hollywood',
    genre: 'Sci-Fi · Adventure', rating: '7.9',
    universe: 'Dune Saga', universeOrder: 1, relation: 'Part One',
    trailerYoutubeId: 'n9xhJrPXop4',
    poster: 'https://image.tmdb.org/t/p/w780/v1tRXZ4JtD2Iv6fjkPvT4GiwslV.jpg',
    description: 'A noble family becomes embroiled in a war for the desert planet Arrakis, the only source of the most precious substance in the universe.',
    cast: [
      { name: 'Timothée Chalamet', character: 'Paul Atreides', photo: 'https://image.tmdb.org/t/p/w185/BE2sdjpgsa2rNTFa66f7upkaOP.jpg' },
      { name: 'Rebecca Ferguson', character: 'Lady Jessica', photo: 'https://image.tmdb.org/t/p/w185/vGpQFBQnmKe6o0A5kq3gPAMsqxr.jpg' },
      { name: 'Oscar Isaac', character: 'Duke Leto Atreides', photo: 'https://image.tmdb.org/t/p/w185/dW5U5yrIIPmMjRThR9KT2xH4nAk.jpg' },
      { name: 'Jason Momoa', character: 'Duncan Idaho', photo: 'https://image.tmdb.org/t/p/w185/6dEFBpZH8C8OijsynkSajQT99Pb.jpg' },
      { name: 'Zendaya', character: 'Chani', photo: 'https://image.tmdb.org/t/p/w185/sSmCmsIKbSFQMtNBpwDHnEJaBKT.jpg' },
      { name: 'Josh Brolin', character: 'Gurney Halleck', photo: 'https://image.tmdb.org/t/p/w185/dDVz19F5lc5GMPK72m3vNUfFqSx.jpg' },
    ],
  },
  {
    id: 'dune', title: 'Dune: Part Two', year: '2024', industry: 'Hollywood',
    genre: 'Sci-Fi · Adventure', rating: '8.5',
    universe: 'Dune Saga', universeOrder: 2, relation: 'Part Two',
    trailerYoutubeId: '3DPy-FDdSeM',
    poster: 'https://image.tmdb.org/t/p/w780/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    cast: [
      { name: 'Timothée Chalamet', character: 'Paul Atreides', photo: 'https://image.tmdb.org/t/p/w185/BE2sdjpgsa2rNTFa66f7upkaOP.jpg' },
      { name: 'Zendaya', character: 'Chani', photo: 'https://image.tmdb.org/t/p/w185/sSmCmsIKbSFQMtNBpwDHnEJaBKT.jpg' },
      { name: 'Rebecca Ferguson', character: 'Lady Jessica', photo: 'https://image.tmdb.org/t/p/w185/vGpQFBQnmKe6o0A5kq3gPAMsqxr.jpg' },
      { name: 'Austin Butler', character: 'Feyd-Rautha', photo: 'https://image.tmdb.org/t/p/w185/lpVqCCcxVHP0f8hcSWFmF5TBCKa.jpg' },
      { name: 'Florence Pugh', character: 'Princess Irulan', photo: 'https://image.tmdb.org/t/p/w185/kdGHqDVHRVWpMwyCdBP3VCJXQOS.jpg' },
      { name: 'Josh Brolin', character: 'Gurney Halleck', photo: 'https://image.tmdb.org/t/p/w185/dDVz19F5lc5GMPK72m3vNUfFqSx.jpg' },
    ],
  },
  {
    id: 'hawa', title: 'Hawa', year: '2022', industry: 'Bangladesh',
    genre: 'Mystery · Thriller', rating: '7.8',
    universe: 'Standalone', universeOrder: 0, relation: 'Standalone',
    trailerYoutubeId: 'UStAl5UtAOI',
    poster: 'https://image.tmdb.org/t/p/w780/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    description: 'A mysterious and enchanting woman joins a fishing trawler, gradually changing the minds and fates of the entire crew in the Bay of Bengal.',
    cast: [
      { name: 'Chanchal Chowdhury', character: 'Chan Majhi', photo: 'https://image.tmdb.org/t/p/w185/wDBWVmFDrD8YQSKDpjV5jd6YMYA.jpg' },
      { name: 'Nazifa Tushi', character: 'Hawa', photo: 'https://image.tmdb.org/t/p/w185/lZa5EB6PVJBT5mEk9d69GYAMoYh.jpg' },
      { name: 'Sariful Razz', character: 'Gulaal', photo: 'https://image.tmdb.org/t/p/w185/vJqR9jjZhUqWdHRHRJDJkpSQJHO.jpg' },
      { name: 'Sumon Anwar', character: 'Kuddus', photo: 'https://image.tmdb.org/t/p/w185/eJmGzIZ5DdVOy2Mg1mwjMBFxCJc.jpg' },
      { name: 'Shohel Mondol', character: 'Ibrahim', photo: 'https://image.tmdb.org/t/p/w185/gJCyS6UjgRtFqVnmPfRFiAMHstw.jpg' },
    ],
  },
  {
    id: 'poran', title: 'Poran', year: '2022', industry: 'Bangladesh',
    genre: 'Romance · Thriller', rating: '7.2',
    universe: 'Standalone', universeOrder: 0, relation: 'Standalone',
    trailerYoutubeId: 'D4GkWlQZ8mk',
    trailerEmbedDisabled: true, // embedding disabled
    poster: 'https://xl.movieposterdb.com/23_02/2022/21281462/xl_poran-movie-poster_a0546891.jpg',
    description: 'A street-level drug supplier falls deeply in love with a college student — a complicated bond that spirals into tragedy and self-transformation.',
    cast: [
      { name: 'Sariful Razz', character: 'Poran', photo: 'https://image.tmdb.org/t/p/w185/vJqR9jjZhUqWdHRHRJDJkpSQJHO.jpg' },
      { name: 'Bidya Sinha Saha Mim', character: 'Tora', photo: 'https://image.tmdb.org/t/p/w185/dAwnGABPZoTvv2hKhByMOj1RLPQ.jpg' },
      { name: 'Yash Rohan', character: 'Sifat', photo: 'https://image.tmdb.org/t/p/w185/pTAJVzCTEaxpRLSEMJoJNVVfGvX.jpg' },
    ],
  },
  {
    id: 'baahubali',
    title: 'Baahubali: The Beginning', year: '2015', industry: 'Telugu',
    genre: 'Action · Epic', rating: '8.0',
    universe: 'Baahubali Universe', universeOrder: 1, relation: 'Part One',
    trailerYoutubeId: 'oVLLLHcRGpg',
    trailerEmbedDisabled: true, // Arka Media Works blocks embedding
    poster: 'https://image.tmdb.org/t/p/w780/9BAjt8nSSms62uOVYn1t3C3dVto.jpg',
    description: 'A young man raised by tribespeople discovers his royal heritage and embarks on an epic quest to rescue a captive queen.',
    cast: [
      { name: 'Prabhas', character: 'Mahendra / Amarendra Baahubali', photo: 'https://image.tmdb.org/t/p/w185/rP8BXGMFhNKKpRVRmKAtZhKxpzN.jpg' },
      { name: 'Rana Daggubati', character: 'Bhallala Deva', photo: 'https://image.tmdb.org/t/p/w185/jxLlpToqkQR9FGnphQQEFE6rfYb.jpg' },
      { name: 'Anushka Shetty', character: 'Devasena', photo: 'https://image.tmdb.org/t/p/w185/mKFrh4WMnQDBvVhDiQ6KesFKGEI.jpg' },
      { name: 'Tamannaah Bhatia', character: 'Avanthika', photo: 'https://image.tmdb.org/t/p/w185/yRLJMoFcbQqV9ORqCIoKiV6Klmu.jpg' },
      { name: 'Ramya Krishnan', character: 'Sivagami', photo: 'https://image.tmdb.org/t/p/w185/h6fXCrLKxCJHEmpRhfF0x1SxLe8.jpg' },
      { name: 'Sathyaraj', character: 'Kattappa', photo: 'https://image.tmdb.org/t/p/w185/1xwDMhZUd4aNiNiAQ5mfKKPPSca.jpg' },
    ],
  },
  {
    id: 'rrr', title: 'RRR', year: '2022', industry: 'Telugu',
    genre: 'Action · Drama', rating: '7.8',
    universe: 'Standalone', universeOrder: 0, relation: 'Standalone',
    trailerYoutubeId: 'GY4BgdUSpbE',
    poster: 'https://image.tmdb.org/t/p/w780/wE0I6efAW4cDDmZQWtwZMOW44EJ.jpg',
    description: 'A fictional story of two legendary Indian revolutionaries — Alluri Sitarama Raju and Komaram Bheem — and their journey of friendship and revolt against British rule.',
    cast: [
      { name: 'N. T. Rama Rao Jr.', character: 'Komaram Bheem', photo: 'https://image.tmdb.org/t/p/w185/8bCgcAiOoQiJXjyLK5IFNGXGxBJ.jpg' },
      { name: 'Ram Charan', character: 'Alluri Sitarama Raju', photo: 'https://image.tmdb.org/t/p/w185/pE9AEO5Cl7GJP2gVKLaFoJR4r4R.jpg' },
      { name: 'Alia Bhatt', character: 'Sita', photo: 'https://image.tmdb.org/t/p/w185/5kFd34mXEJVdRy9OtXiPNMagRHD.jpg' },
      { name: 'Ajay Devgn', character: 'Venkataraman', photo: 'https://image.tmdb.org/t/p/w185/xqxHjN9u3V3yIGJ5OgdPkuMjkFP.jpg' },
      { name: 'Shriya Saran', character: 'Sarojini', photo: 'https://image.tmdb.org/t/p/w185/cK5lOHDJhzC7tGQZ5pLfxiEcBM9.jpg' },
      { name: 'Ray Stevenson', character: 'Scott', photo: 'https://image.tmdb.org/t/p/w185/a7x0AQq5mHOIzJF0h7E0f5ynfqk.jpg' },
    ],
  },
  {
    id: 'kalki', title: 'Kalki 2898 AD', year: '2024', industry: 'Telugu',
    genre: 'Sci-Fi · Action', rating: '7.0',
    universe: 'Kalki Cinematic Universe', universeOrder: 1, relation: 'Universe entry',
    trailerYoutubeId: '0KWswr0gwtk',
    poster: 'https://image.tmdb.org/t/p/w780/rstcAnBeCkxNQjNp3YXrF6IP1tW.jpg',
    description: 'Set in a dystopian future 6,000 years after the Kurukshetra war, a bounty hunter and an immortal warrior race to protect the child foretold to be the final avatar of Vishnu.',
    cast: [
      { name: 'Prabhas', character: 'Bhairava', photo: 'https://image.tmdb.org/t/p/w185/rP8BXGMFhNKKpRVRmKAtZhKxpzN.jpg' },
      { name: 'Deepika Padukone', character: 'SUM-80 (Sumathi)', photo: 'https://image.tmdb.org/t/p/w185/7nUFKECIGNChMjsJKqx6KJgF4J2.jpg' },
      { name: 'Amitabh Bachchan', character: 'Ashwatthama', photo: 'https://image.tmdb.org/t/p/w185/9KnIzPCizuRJjIqv4XT4UGnZXfL.jpg' },
      { name: 'Kamal Haasan', character: 'Supreme Yaskin', photo: 'https://image.tmdb.org/t/p/w185/5qNrAKlpGHpRaT5a3bLlElPqZ5m.jpg' },
      { name: 'Disha Patani', character: 'Roxo', photo: 'https://image.tmdb.org/t/p/w185/8T7pMbiJKqcjSHHYPFrgBaFvLBD.jpg' },
    ],
  },
  {
    id: 'pathaan', title: 'Pathaan', year: '2023', industry: 'Bollywood',
    genre: 'Action · Thriller', rating: '5.8',
    universe: 'YRF Spy Universe', universeOrder: 4, relation: 'Shared universe',
    trailerYoutubeId: 'nGxNFT4LLQE',
    trailerEmbedDisabled: true, // YRF blocks embedding
    poster: 'https://image.tmdb.org/t/p/w780/arf00BkwvXo0CFKbaD9OpqdE4Nu.jpg',
    description: 'An exiled Indian spy returns to thwart a deadly plan by a rogue operative who seeks to deliver catastrophic revenge on his own country.',
    cast: [
      { name: 'Shah Rukh Khan', character: 'Pathaan', photo: 'https://image.tmdb.org/t/p/w185/aFZP53TSxfR7PVJG7TpNPKbD0tM.jpg' },
      { name: 'Deepika Padukone', character: 'Rubina Mohsin', photo: 'https://image.tmdb.org/t/p/w185/7nUFKECIGNChMjsJKqx6KJgF4J2.jpg' },
      { name: 'John Abraham', character: 'Jim', photo: 'https://image.tmdb.org/t/p/w185/dJKvFuPnQNnqeAFCKNhqcMEiN0A.jpg' },
      { name: 'Dimple Kapadia', character: 'Nandini', photo: 'https://image.tmdb.org/t/p/w185/rJE8CqNGPiPBRDmBTqnLGmNRmWi.jpg' },
      { name: 'Salman Khan', character: 'Tiger (cameo)', photo: 'https://image.tmdb.org/t/p/w185/zAzJCMqOpXlD0sL3YHZE4KFHnBT.jpg' },
    ],
  },
  {
    id: 'animal', title: 'Animal', year: '2023', industry: 'Bollywood',
    genre: 'Action · Drama', rating: '6.5',
    universe: 'Standalone', universeOrder: 0, relation: 'Standalone',
    trailerYoutubeId: 'NGr_hpLvj0E',
    poster: 'https://image.tmdb.org/t/p/w780/oaGvjB0DvdhXhOAuADfHb261ZHa.jpg',
    description: "A son's obsessive love for his estranged father draws him into a world of violence and power, transforming him into something primal.",
    cast: [
      { name: 'Ranbir Kapoor', character: 'Ranvijay Singh', photo: 'https://image.tmdb.org/t/p/w185/mJFlPTuMgX4QRpM0TkFjdxaCL6C.jpg' },
      { name: 'Anil Kapoor', character: 'Balbir Singh', photo: 'https://image.tmdb.org/t/p/w185/jO8JFfJqxvfxOEbGZLLSxbK4hbh.jpg' },
      { name: 'Rashmika Mandanna', character: 'Geetanjali', photo: 'https://image.tmdb.org/t/p/w185/8ufpjSGUZkNL5SATkdMnROiJoBK.jpg' },
      { name: 'Bobby Deol', character: 'Abrar Haque', photo: 'https://image.tmdb.org/t/p/w185/dGMFSLJfDPgfgAEqjQtKbIHMGXg.jpg' },
      { name: 'Tripti Dimri', character: 'Zoya', photo: 'https://image.tmdb.org/t/p/w185/jM0NpSMqfKGnMsYNWADxCZGYVoK.jpg' },
    ],
  },
];

// ── Connections map ────────────────────────────────────────────────────────
export const related: Record<string, string[]> = {
  'iron-man':          ['iron-man-2', 'avengers', 'civil-war'],
  'iron-man-2':        ['iron-man', 'avengers'],
  'avengers':          ['iron-man', 'captain-america-winter-soldier', 'guardians'],
  'captain-america-winter-soldier': ['avengers', 'civil-war'],
  'guardians':         ['avengers', 'infinity-war'],
  'civil-war':         ['captain-america-winter-soldier', 'black-panther', 'spider-man-nwh'],
  'black-panther':     ['civil-war', 'infinity-war'],
  'thor-ragnarok':     ['infinity-war'],
  'infinity-war':      ['avengers', 'guardians', 'black-panther', 'thor-ragnarok', 'endgame'],
  'endgame':           ['infinity-war', 'spider-man-nwh'],
  'spider-man-nwh':    ['endgame', 'civil-war'],
  'dune-part-one':     ['dune'],
  'dune':              ['dune-part-one'],
  'hawa':              [],
  'poran':             [],
  'baahubali':         [],
  'rrr':               [],
  'kalki':             [],
  'pathaan':           [],
  'animal':            [],
};

// ── Universe definitions (for the timeline screen) ─────────────────────────
export type Universe = {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  movieIds: string[]; // in chronological/release order
};

export const universes: Universe[] = [
  {
    id: 'mcu',
    title: 'Marvel Cinematic Universe',
    subtitle: 'The interconnected story of Earth\'s mightiest heroes',
    color: '#5C1E2A',
    movieIds: [
      'iron-man', 'iron-man-2', 'avengers',
      'captain-america-winter-soldier', 'guardians',
      'civil-war', 'thor-ragnarok', 'black-panther',
      'infinity-war', 'endgame', 'spider-man-nwh',
    ],
  },
  {
    id: 'dune-saga',
    title: 'Dune Saga',
    subtitle: 'The epic chronicle of Arrakis and the spice',
    color: '#4A3519',
    movieIds: ['dune-part-one', 'dune'],
  },
  {
    id: 'baahubali',
    title: 'Baahubali Universe',
    subtitle: 'The legendary Indian epic of power and destiny',
    color: '#3A2810',
    movieIds: ['baahubali'],
  },
  {
    id: 'kalki-cu',
    title: 'Kalki Cinematic Universe',
    subtitle: 'A mythic science-fiction saga of prophecy',
    color: '#51412A',
    movieIds: ['kalki'],
  },
  {
    id: 'yrf',
    title: 'YRF Spy Universe',
    subtitle: 'India\'s connected world of elite spy thrillers',
    color: '#1E3450',
    movieIds: ['pathaan'],
  },
];

export const comments = [
  { name: 'MovieBuff', time: '2h ago', movie: 'Iron Man', text: 'Still one of the best character introductions in superhero cinema.', likes: 128 },
  { name: 'CinephileBD', time: '5h ago', movie: 'Hawa', text: 'The atmosphere and performances make this such a memorable watch.', likes: 64 },
  { name: 'FrameByFrame', time: '1d ago', movie: 'RRR', text: 'The scale, action and music are absolutely incredible.', likes: 91 },
  { name: 'DuneFan', time: '3h ago', movie: 'Dune: Part Two', text: 'Villeneuve has crafted something truly mesmerizing.', likes: 203 },
  { name: 'MarvelHead', time: '12h ago', movie: 'Endgame', text: '"I am Iron Man" — the most perfect ending.', likes: 512 },
];


