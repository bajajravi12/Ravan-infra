import PlayerFrame from "@/app/watch/PlayerFrame";

const AAKASAM_PLAYER =
  "https://new3.dotplay.cfd/dotplay/tt33044571&toekn=hJA4whZ4a12Mmo4Bu9ecTE1QJPNfGUgh0fD4AzoHvFYKn3KkTVZb7ex4rBbnm9ULCmjRAi2ZMvq7ktAL2TnOgcCcuqJGXt-e37MC6F3ncZ10mE-mSFgCTgQwM4bG7Bjx7wYXEpT2rmsJrRHIzAQ5udOg8BS2KoEdQmteXYASq5o";

export const dynamic="force-dynamic";

export default function MoviesPage(){
  return <section className="page moviesPage">
    <div className="shell">
      <div className="sectionHead">
        <div>
          <div className="eyebrow">MOVIES</div>
          <h1>Movies</h1>
          <p>Available movies ek jagah.</p>
        </div>
      </div>

      <article className="movieCard">
        <div className="moviePoster">
          <img
            src="https://cdn.district.in/movies-assets/images/cinema/aaa-b442ca80-e8a5-11f1-a59c-a9ef15aff976.jpg?im=Resize%2Cwidth%3D400"
            alt="Aakasamlo Oka Tara poster"
          />
        </div>
        <div className="movieCardBody">
          <div className="eyebrow">TELUGU · 2026</div>
          <h2>Aakasamlo Oka Tara</h2>
          <p>2026 · Dulquer Salmaan · Telugu</p>
          <div className="moviePlayer">
            <PlayerFrame
              src={AAKASAM_PLAYER}
              title="Aakasamlo Oka Tara (2026)"
              episodeId="movie-aakasamlo-oka-tara"
              resolveSource={AAKASAM_PLAYER}
            />
          </div>
        </div>
      </article>
    </div>
  </section>;
}
