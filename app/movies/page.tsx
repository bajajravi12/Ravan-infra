import {AnalyticsTracker} from "@/app/AnalyticsTracker";
import PlayerFrame from "@/app/watch/PlayerFrame";

const MOVIE_PLAYER =
  "https://hbplay.pages.dev/?u=aHR0cHM6Ly9jZG4ubGVuaW4uYnV6ei9EcmlzaHlhbTMgLSBUaGUgQ29uY2x1c2lvbiAyMDI2IEJvbGx5d29vZCBIaW5kaSBNb3ZpZSBQcmVEdkQgNzIwcC5ta3Y/dG9rZW49NWJjNzlkNmQ1MThjZDdmOGViMjc0MDE1ZDUyMDNlZjA=&m=dmlkZW8veC1tYXRyb3Nr&t=RHJpc2h5YW0zIC0gVGhlIENvbmNsdXNpb24gKDIwMjYpIEJvbGx5d29vZCBIaW5kaSBNb3ZpZSBQcmVEdkQgNzIwcC5ta3Y=";

const BETHLEHEM_PLAYER =
  "https://articleweb.xyz/vid/gofile.php?id=Xp4IpYRpj5Q88Q";

const AAKASAM_PLAYER =
  "https://new3.dotplay.cfd/dotplay/tt33044571&toekn=hJA4whZ4a12Mmo4Bu9ecTE1QJPNfGUgh0fD4AzoHvFYKn3KkTVZb7ex4rBbnm9ULCmjRAi2ZMvq7ktAL2TnOgcCcuqJGXt-e37MC6F3ncZ10mE-mSFgCTgQwM4bG7Bjx7wYXEpT2rmsJrRHIzAQ5udOg8BS2KoEdQmteXYASq5o";

export const dynamic="force-dynamic";

export default function MoviesPage(){
  return <section className="page moviesPage">
    <AnalyticsTracker contentType="movie" contentId="drishyam-3" contentTitle="Drishyam 3 — The Conclusion"/>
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
            src="https://serialtvmaza.net/wp-content/uploads/2026/10/Drishyam-640x330.jpg"
            alt="Drishyam 3 — The Conclusion poster"
          />
        </div>
        <div className="movieCardBody">
          <div className="eyebrow">FEATURED MOVIE</div>
          <h2>Drishyam 3 — The Conclusion</h2>
          <p>2026 · Hindi</p>
          <div className="moviePlayer">
            <iframe
              src={MOVIE_PLAYER}
              title="Drishyam 3 — The Conclusion (2026)"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </article>

      <article className="movieCard">
        <div className="moviePoster">
          <img
            src="https://static2.showtimes.com/poster/160x236/bethlehem-kudumba-unit-291361.jpg"
            alt="Bethlehem Kudumba Unit poster"
          />
        </div>
        <div className="movieCardBody">
          <div className="eyebrow">HINDI DUBBED</div>
          <h2>Bethlehem Kudumba Unit</h2>
          <p>Hindi Dubbed</p>
          <div className="moviePlayer">
            <PlayerFrame
              src={BETHLEHEM_PLAYER}
              title="Bethlehem Kudumba Unit — Hindi Dubbed"
              episodeId="movie-bethlehem-kudumba-unit"
              resolveSource={BETHLEHEM_PLAYER}
            />
          </div>
        </div>
      </article>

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
