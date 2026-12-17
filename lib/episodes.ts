import fs from "fs";
import path from "path";
import {neon} from "@neondatabase/serverless";

export type Episode={
  id:string;
  episodeNo:number;
  title:string;
  date:string;
  playerUrl:string;
};

const filePath=path.join(process.cwd(),"data","episodes.json");

function fileEpisodes():Episode[]{
  try{
    const episodes = JSON.parse(fs.readFileSync(filePath,"utf8")) as Episode[];
    if (!episodes.some((ep) => ep.episodeNo === 73)) {
      episodes.push({"id":"bb20-ep73","episodeNo":73,"title":"Bigg Boss 20 — Episode 73","date":"2026-11-17","playerUrl":"https://biggboss20.live/video-player/Gq9ykHFmu9_c5qlgwkwYvSt4Xg4bqMc8wg6d9snLnONM5LvpFHcZmO8tQSe734uFyTWO_n1nacuEi9zE3sMrIQQQVyra4oRQuibWpMW1jNz8XZIXc-lSsqpwSq4506C6-Hjyw43Fpeo2xqa6O0tHzNcH1H6wIjzV0LfXklX4A3HfXV_V-5o"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 74)) {
      episodes.push({"id":"bb20-ep74","episodeNo":74,"title":"Bigg Boss 20 — Episode 74","date":"2026-11-18","playerUrl":"https://biggboss20.live/video-player/7XBaEwnH-hwPFFBdq9J-SiQJX51VjaieqjpFnXyC-Ba_QyGXJDLEmoJDRrGF8dICnsfzf1TzQhT6e24QtOcFCwrE5SC4E4rrnZ0uEtwmvnfY_k55ijWTIQJwMr7jM2Zf33E4MjuNHJrw4dJtJ6O1H0jA89mqXmUrGK5k40W60ZxKoJNfEEU"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 75)) {
      episodes.push({"id":"bb20-ep75","episodeNo":75,"title":"Bigg Boss 20 — Episode 75","date":"2026-11-19","playerUrl":"https://biggboss20.live/video-player/gzRXQA_cY4J0QPpC_BfQpCLeqb7-7cOKu84EjS5USzj0E4RMVWXTJNLKvn8EjxDaCwXpsuGRfuM95oPRScy5PuqvkXC9zlNbh8gBtR6TzvqW3QI8BYfSK9ADgdjGdnmPCa_lWWLPezcsrVhOy2iaoulf9rhh1oqak824aoEIifSyYdcOkuQ"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 76)) {
      episodes.push({"id":"bb20-ep76","episodeNo":76,"title":"Bigg Boss 20 — Episode 76","date":"2026-11-20","playerUrl":"https://biggboss20.live/video-player/xK32Rrr7FP7FeZ9yCvlERYbs-ug-OP2PPyjj4HZ2Sub8uB8zGYvbKEKkW81kSC53LDNfuaw9i--F4vmvLq1cXUXc_jslZv_5Z7SqukgEYOuqNGpp4xfs8dX07WUd1vT0iAaE5VIq90O0geMlEmlg72rg8NhlgjFy9q00mxYCCrNu07D0a54"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 77)) {
      episodes.push({"id":"bb20-ep77","episodeNo":77,"title":"Bigg Boss 20 — Episode 77","date":"2026-11-21","playerUrl":"https://biggboss20.live/video-player/_rdkESu5Fyc9J8ZK__etUvAakckbNJPD-zBN4aqBmWEoLoKKGkh6gYFJauHN5vHLXtsTYSaw1gy8kPtIfJQ-yJovHeNj72tgQR4hcSnzrjsQKS09pOCMaIQw8L8o0r958mcV0Pk1Bgz_SYyp6_ehRY9M_mE_hRhrrnYcig3CoXrLNFWLd8I"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 78)) {
      episodes.push({"id":"bb20-ep78","episodeNo":78,"title":"Bigg Boss 20 — Episode 78","date":"2026-11-22","playerUrl":"https://biggboss20.live/video-player/_mcaCGsgnGVFVlmhqmvElAWk1iBjUWxoh_aVZA0xrwBXZYtsMetFpBUpxvASPswawvYBg35Vc8ap26iN1dZhc0ZBVS40duJiPEHMMP3ucm8WZSe-b796GlCm4R4G4x380MNTrtPvpObQYzWp0WJPzvuvcmM_tYZjMNrv002IjLZ_S_R9In8"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 79)) {
      episodes.push({"id":"bb20-ep79","episodeNo":79,"title":"Bigg Boss 20 — Episode 79","date":"2026-11-23","playerUrl":"https://biggboss20.live/video-player/d9lICKKm5tvq0ESRzRBxa7UVvg76aoN80CDo_wF1-H71UBBWKdSL8tRqSRpXuHI8EKrJIXbwC7nz7xoDm7apnuXsvj2eVnW9zeQDBjxlNM8LmMdmGx-RyFdS4aHRat5LUcj3xsc_Q5QKjCP4GTtdLpERBtFxyz3sp-5I6qv_ZpxJWEDrEL0"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 80)) {
      episodes.push({"id":"bb20-ep80","episodeNo":80,"title":"Bigg Boss 20 — Episode 80","date":"2026-11-24","playerUrl":"https://biggboss20.live/video-player/YeMSXEWTEGnqjLdJWeGkZJkIDA5XCgHHX0YnTAFRgUE29mVzeagAfB-sPS2-qokQDQPxQI6f-DzsvAisfo78HfPUm1gFFLbacY7EaEeoSRH8e77qaxPeAf0PGoBQeyWwTdqS0lK7aidpb047rzQQxMa-HUDQg1zOMimfGLMKIw3zG97GhC4"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 81)) {
      episodes.push({"id":"bb20-ep81","episodeNo":81,"title":"Bigg Boss 20 — Episode 81","date":"2026-11-25","playerUrl":"https://biggboss20.live/video-player/G5vKdFrsj5vAdtpMS2LjAVWLYB1-uejQrFKlBTx80ncJ6LCWDFcox7iFSYxzE5-1p4fLVTMkRQbOk435TSmTQkS6g_ewAUQ9d8rZ6hnioWZOw8i0NCbxfK-jz80kCTQTgv-M-gqrjq4DrmrTlHTAtdHg7xTfXXaDC9ps02ldKRze5iUtArg"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 83)) {
      episodes.push({"id":"bb20-ep83","episodeNo":83,"title":"Bigg Boss 20 — Episode 83","date":"2026-11-27","playerUrl":"https://biggboss20.live/video-player/WPol-y2pCUVZhvgDGcDFg09OK1D0bZUk3KyqwkDkYYtNXT4RQrX2-fjCD_gLzBWaGkNN1dQpfxsdDMwYKHynq14IkoVsB8xeRKVbbgOO5RQbMmKc2n_6DXcjhOqTNAPg-big2CPAk8Re3FakS-A_FnHL68gZEeOxwiE4YTCAzUL8KwndxEo"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 84)) {
      episodes.push({"id":"bb20-ep84","episodeNo":84,"title":"Bigg Boss 20 — Episode 84","date":"2026-11-28","playerUrl":"https://biggboss20.live/video-player/g4Qr0d74W4VdfJMQeBCDFu00uiP5s-gZ-jTqN_ed11e4W_DyzLcvfAVz_T4xL8B1yP4Ne-0CZMnqnQuTgREULwS4KL4I016_fM5Gca9Nkm4U6L9DaLEdTfUKE88lIR6pKOZLvVWOTEYIjON75K7Rd-ka1BqdwoGbY8bfasNVbtsG4V07mGw"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 85)) {
      episodes.push({"id":"bb20-ep85","episodeNo":85,"title":"Bigg Boss 20 — Episode 85","date":"2026-11-29","playerUrl":"https://biggboss20.live/video-player/uk8Iz5-Fi3bug1BHep0tKcOcHS7QPSoCJnFGuPXsV9TRwdKCuyfmS_8h5chs6Mel0cnBgev3napUlGcrAHZYeQYPhesK80ZDNupxw3z_skGZ9Ip-XzsEDFnhQwDr6gSx7nKd_b9TMxQRTnt-oKfiSpIFBhCjElygc022-LWobswz8LXQGR0"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 87)) {
      episodes.push({"id":"bb20-ep87","episodeNo":87,"title":"Bigg Boss 20 — Episode 87","date":"2026-12-01","playerUrl":"https://biggboss20.live/video-player/x0FoGpbAjJydAugRGVK9P6vzQNuYOMZoJNbKTT03VryLG257ndWWMONlAuDFrrX2QXfYqyeL2K6FU4qD0lAIR5GlYSBQErSAt-JOaL8Kekma2OZt2SL6uCIEXTH9PkuVr-9VCtFxD7FGxvl9xnNedKmFzLwGPZOMyOun5MtddK3nEfcqPiY"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 88)) {
      episodes.push({"id":"bb20-ep88","episodeNo":88,"title":"Bigg Boss 20 — Episode 88","date":"2026-12-02","playerUrl":"https://biggboss20.live/video-player/HDouIeN9V-cfKNOYd5nAzW5hcSf2_mN-4v3M7Ty40aMWbX2UG_oZJ_9SV8WVY3vl_waEvRU-5QmErYJZDToI1z9n7pbpCvzL8XvpUiySpM6MFL7FzcStqvc5KWKJZu_ezGjKNeVcKAat8ZYkFDmBldTbBd1FXGZyhlxZ_TKLas344qZ0QSw"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 89)) {
      episodes.push({"id":"bb20-ep89","episodeNo":89,"title":"Bigg Boss 20 — Episode 89","date":"2026-12-03","playerUrl":"https://biggboss20.live/video-player/g2Yy6GHlW_nJBbx2SMkzKS9R2ydjyk2q_syLFSMfDT18f7lOymTu8YiMpFro51NWxNU4jZYsH40HL8EW2NR4KxASakLGrida3Yl-yIiFeb_weo-B1ahzZkMFPUekbct0ZWWKsqhGq8HWePlJzbA4rFaJUdHZWbH6ReNZohH089LNvBmHpJI"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 91)) {
      episodes.push({"id":"bb20-ep91","episodeNo":91,"title":"Bigg Boss 20 — Episode 91","date":"2026-12-05","playerUrl":"https://biggboss20.live/video-player/J2_HyG2QhPqjy6FjmhBkWT6zy_xbsR7x8BnhprOdzEPwrmjy55MiVVblFOG7j15-YntKyi_c_1a-JrfRgi862jCTXxcFhLRnoqGurSiTySW5LAAl-48md9ItFzVgc3DJomRm9hkMvHx_zsYwFvujZdWanhFp6QunjnHOve0Ipeakt7raJnI"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 93)) {
      episodes.push({"id":"bb20-ep93","episodeNo":93,"title":"Bigg Boss 20 — Episode 93","date":"2026-12-07","playerUrl":"https://biggboss20.live/video-player/hVxri3uzWherfg2W3ckiUkXm9H6l4L76OMim4gYbTQwGSB4nfA3A8Zn9DGPCMVEBGPC7_rCzuWBgcbG6UxaXYui6rvM63U-mAzBhHUFwdp2uqXTIBh0hSy8c7msOMT5e-zPUWvqpWjU_lQJck6e_keMzYGbzlbLFJWLdxIkJxRMIcfgNdR8"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 94)) {
      episodes.push({"id":"bb20-ep94","episodeNo":94,"title":"Bigg Boss 20 — Episode 94","date":"2026-12-08","playerUrl":"https://biggboss20.live/video-player/9PGrEGVYC-vYFWH4spcisMKdWCDhjZhZZi___9NsmaH05oLWOx28AumEoPz6iMqNR0-vgEaWhCmmD-bh4YmGZRY2jCQbdblo0puW5QtghZY_Y5_CCXbO5zb_YF43fYV6IZElzPKIjCRA21mH1HIdEtk-NJXmWjopPMvHpKEBBQmvIK2SNZk"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 96)) {
      episodes.push({"id":"bb20-ep96","episodeNo":96,"title":"Bigg Boss 20 — Episode 96","date":"2026-12-10","playerUrl":"https://biggboss20.live/video-player/8lk5qoOqZ_VKkYWWy2vMrmFyxRAyW8UdBnEi0kes0-z9cvUvXbRqX_p32Rr2aHqmK6XmoEsZZNatreUCHGr8LQ7wMT2DYbwUgDSrLHshnw5WX8AGNhWB_2AAVSH2RHnCeNukbvVAGIVqEEpG2i610J0e4T1d5Ai9hkb0T72yWVRUmEhMuKA"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 97)) {
      episodes.push({"id":"bb20-ep97","episodeNo":97,"title":"Bigg Boss 20 — Episode 97","date":"2026-12-11","playerUrl":"https://biggboss20.live/video-player/1WkjX9ujCCE_ltKEHFHPwquKyrPEJbiprqY7NLD6ld_fMZiDNzki9rDoHVtJFfAD-JGwz_M0eJH7Su0Rxt4lovTUh7q705Vfu7UIqz_a7eV-cLsojeUNR0-6qyFx6_z1CobPujA_GJ1mdPv05iID5n31PLriJ3DJWI9LOZla1gnMfaboTck"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 103)) {
      episodes.push({"id":"bb20-ep103","episodeNo":103,"title":"Bigg Boss 20 — Episode 103","date":"2026-12-17","playerUrl":"https://biggboss20.live/video-player/n9IWyhTLP_uFLQ5nsuIXdvRKqEWRox34KIoLCjmRhSa7rZ4seeM3aMtuZcD1FziSstmeb41XYCVd_qFzmuFBmi3Iw6C_elk8-w3B74j9IHIEVLYZQHMT5f29BhCl0kY9cMB4PxSi8lpGmAUA2x2UXz6P7WXDLa61loHGRiZB6GcYPaR3_ZE"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 102)) {
      episodes.push({"id":"bb20-ep102","episodeNo":102,"title":"Bigg Boss 20 — Episode 102","date":"2026-12-16","playerUrl":"https://biggboss20.live/video-player/wKpQA12LtRRAyslzwsnzfGmt9hUX06G3kD1SKkSYhI2HrAcYKKUKATx77WS3ArPkxih9w9FL9NZFDvXq0sGzV-lGYbqRzGWxMORZbZwlUDE03LZc9_8e4PfsVt1pKdsqcksFO-wjJAxWS7DnPiQlUblaleFM2Gq1UMHpfGrGsfLc5K13q24"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 101)) {
      episodes.push({"id":"bb20-ep101","episodeNo":101,"title":"Bigg Boss 20 — Episode 101","date":"2026-12-15","playerUrl":"https://biggboss20.live/video-player/zYqRAsIa0FsQ8sm0zdvmqw41jFsohlFzP6rnMvg6Vh-vyT8LZUj4mnsARPokCMQzlDtfjalYLpLoA6p147aJRvQO-nRaM5UDf9up6eGpwlU2393qQzFm6dNS2BGUMg1HurEfv_9dayZj-LBWrQnEBbXMOt0nOkk6Ab2mHmuaXU8OhQY-qeQ"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 100)) {
      episodes.push({"id":"bb20-ep100","episodeNo":100,"title":"Bigg Boss 20 — Episode 100","date":"2026-12-14","playerUrl":"https://biggboss20.live/video-player/mlmfao1rbTGHW4Itc3wKs1pODPNDd4EX2_KMwKqTB8HS0n5UG6cQYZpmcElyFVOwqkrnY2FCJ7NMOXXTxUt95Uv0HVedlRIewCWCFAXmvRHJd3kCBiDI1gZAi10IdQQAXI5tljwHjSeD0Dhp-ZlP2vfcmgNlkWKNCviF3XWgCC5PyJz4UQo"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 99)) {
      episodes.push({"id":"bb20-ep99","episodeNo":99,"title":"Bigg Boss 20 — Episode 99","date":"2026-12-13","playerUrl":"https://biggboss20.live/video-player/WeSYse8quna-nKukQrLnIflGPB14q3Qeutsc3bqLkeGN4FigE5U6gPMncQYf2MGateyB_5PH9epDgETnX_RrTL9pSliN0O3Q0XxQsRAPOWj06rmkgY5kJEDKHzgKOamnC-tmqyg9bpdValeRaIV6-x7q0VYa8JtqGmQ45ng_9OWpr19muxM"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 98)) {
      episodes.push({"id":"bb20-ep98","episodeNo":98,"title":"Bigg Boss 20 — Episode 98","date":"2026-12-12","playerUrl":"https://biggboss20.live/video-player/YAuSbVP5RsQmwRLIw4zWu-TUifV-1r8C1keEvpF8Veh2LZwWcE1LqOHceKbubo435aWS3Qqc5dyslAn5ErwTvboZsHEGBZoJfb-xDap0CbLZCY_7u9C8sLoFMu4oQ1lWVAQnFNCatuU_60T14AIjLQRq12GH15fnqIRp6R_UaFp_njExTGI"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 95)) {
      episodes.push({"id":"bb20-ep95","episodeNo":95,"title":"Bigg Boss 20 — Episode 95","date":"2026-12-09","playerUrl":"https://biggboss20.live/video-player/e4IDyin_qYJ0Nw-EE3hwqshv2AYCto9-JsHLxwjjypNtYhsfQ2CeP5i9jwEZc9jz2jAiJBU_40_MuuJ0IcdjKBNJXpPvvxFnmarP_RYBvj3M05cMvO-rTN61ythdwkxIwTEB7x8c8YfXz5E-b5rNYKg6z24K4GbCTwrH6ZJkGsJpR_ZR2Vo"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 92)) {
      episodes.push({"id":"bb20-ep92","episodeNo":92,"title":"Bigg Boss 20 — Episode 92","date":"2026-12-06","playerUrl":"https://biggboss20.live/video-player/q_P6mcfTFOE4WGmWsyNTj8PSMI0DMUTXMVZnCJOQ43824mwYM1G7vJIeU59-ARBfBtB6xTCbONHahmYsFy2FXIgLZ7NjhIseIH_fxWrQZeiqgiLCahy0GGRTtMY0b5KLfldrbr5SeNdGE3Aze_a9Ro5Rg8t5vo-z6Fqlm29-2yjliGC_dEA"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 90)) {
      episodes.push({"id":"bb20-ep90","episodeNo":90,"title":"Bigg Boss 20 — Episode 90","date":"2026-12-04","playerUrl":"https://biggboss20.live/video-player/gHk2qWWv-TSH_QCdNv4IAKImUSHoL6BOQBkxKmQWQmmabkkKpWnVCkdyrrqyTGethk_tH264Uie-esBxXHj4RqcJ8Ydd_ADh-AwE2G0TZKOLybI2-nMepL5fD1a1tyhXWe8H8030R7nFzk_3m61CfZYGCmCArZ3hwsOwxi8fdMmnO1RtlFI"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 86)) {
      episodes.push({"id":"bb20-ep86","episodeNo":86,"title":"Bigg Boss 20 — Episode 86","date":"2026-11-30","playerUrl":"https://biggboss20.live/video-player/MkBWDD9Yug2h6zGT4hPUUWdcHCjl1OHz8eSnI39y1n--mcSLPTUTkQpdlOGPCOC1LLc1Nk6TWNWFDAm78qIz2kwU4dVwETHfyLWIJZAEF_3hfhLepKUnFLoDcEXlH9atfskBgb1X1twlzs7C37DvR8lxdvNESnTj3a2zEToJZP2ji22lUOw"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 82)) {
      episodes.push({"id":"bb20-ep82","episodeNo":82,"title":"Bigg Boss 20 — Episode 82","date":"2026-11-26","playerUrl":"https://biggboss20.live/video-player/lKZ0-Jbe6ss_QLrR5ql-MxeqWPGWQhvITvmLmhKzSrVed8Id0oN_XrBGblXJGxePoTzu96r8es6nRjmcjVMe6QCPXcTQw-97jTcVM_Tv16lvMMaOia-aPAvLq92RHWnl3nwYdk8yn0i58puMuxcN7YrG-O66U1QBihrPjtU4mbVNoaxHeBM"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 72)) {
      episodes.push({"id":"bb20-ep72","episodeNo":72,"title":"Bigg Boss 20 — Episode 72","date":"2026-11-16","playerUrl":"https://biggboss20.live/video-player/MUVO6f0-praFwxCkSeJ40byZYmPBbLNBXdVTcuNDGFYli5au1dQgTet1Hnga3O-FKhl8kPAM_bbh0GCTU9ozggIhiLcsJ8OxuBJl6WoTPbEsGJzVoqlYv84CfAf5St-rIgdlKriAl4xicK8wBR6hHzLePylEVZmHWss3HvT0T8Onhp9nBUo"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 58)) {
      episodes.push({"id":"bb20-ep58","episodeNo":58,"title":"Bigg Boss 20 — Episode 58","date":"2026-11-02","playerUrl":"https://biggboss20.live/video-player/1yVByfKeUZdAvsvzgwYFR2kX4anPDQQjc2FsboojyNNaPUj4Et6xvOeA4QDoHC5pe6mK7w0ShLTw-PvTY6t4tSZ6dxwJbzWVCOo9ELCldwyORTTt6duXkYMfZ1CJ3vJ5wyByNxYWgLQB7TB9ArWs05IuZkgwRA3eCwcvihknCqOyr8UrLHs"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 57)) {
      episodes.push({"id":"bb20-ep57","episodeNo":57,"title":"Bigg Boss 20 — Episode 57","date":"2026-11-01","playerUrl":"https://biggboss20.live/video-player/kwyTkt6T-HxXHCccN9VuZKTjR4SWecIu9un3wGfX02ja00lt5lK7BR7mqhYZ16YUxqZ2UK3G0gj3nVlFlFEnyXYI6DZ5MUwGnQ1oAQp3SGwV9kCI_2aUsUXpgU0w-HB9Yc95mTdwHvE_75wUtvXcWqaNx0u5oIEwD672HotsLy_4T677FQE"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 59)) {
      episodes.push({"id":"bb20-ep59","episodeNo":59,"title":"Bigg Boss 20 — Episode 59","date":"2026-11-03","playerUrl":"https://biggboss20.live/video-player/qHllbpVF8kEpY796tGMEbJU1EGz_UP5Bhg92-IrGofhfGGAcuugzDVm43XZKi-t12LdlYK7C-ehePqQ92Bc1LPO_70BcPYaRxHoavspRSPR80LSdqVvteV2z8mI-zeqIpIIEdSD5nMn_EGtBzSHQj0uVnNj9fIb0rUL5GlgAWVzBNeIWrX8"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 60)) {
      episodes.push({"id":"bb20-ep60","episodeNo":60,"title":"Bigg Boss 20 — Episode 60","date":"2026-11-04","playerUrl":"https://biggboss20.live/video-player/SYu4rPwiXjnA-dBPRdwu3JIX_6ydYn80J49LIe_QwKEefdNeJ0RPupl2FxmBVaZ5tpVWMknHP24ttpL05BlQdMFYCNykCn92ubCMEtoSWWooF3M2WOgkEurEC6dOb_O0gUZBXallO344jpnSbKHLe1tAplLIh33c08eWgKzcAVc5sHPX_wE"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 61)) {
      episodes.push({"id":"bb20-ep61","episodeNo":61,"title":"Bigg Boss 20 — Episode 61","date":"2026-11-05","playerUrl":"https://biggboss20.live/video-player/M_j6QUhhJJqDD_XonVubPpKC9spmuDp3JO_FB9vDvcATpML4c9B0d7u7oNXZ4W7scM-tBloPWUDebZjGBdiOO_c5drVuTN-vRu-3po6HAzIHEG1FBcJdzaHxhI0k7pHD7wK50ZwM730lTdXEu7IKuhdLClqVFcMBSeb5x4oddXKNwd_7u1Q"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 62)) {
      episodes.push({"id":"bb20-ep62","episodeNo":62,"title":"Bigg Boss 20 — Episode 62","date":"2026-11-06","playerUrl":"https://biggboss20.live/video-player/f-emNGZYzNx1wU5RMj2MwaoxkVg-BwGx_pmCN19yS4brCChUh7SDZHi7vB2B-PY0xTvFiRbG8frBpVedlL_ruoaULRoiTYZ3pwh6bVTatmC8lmf7i0sF8OqAi4aMri0vSyhr0eoLA4hbj7n5XAW39CnGEgD2lfT5n25fGrrPfJi9ZHZReHg"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 63)) {
      episodes.push({"id":"bb20-ep63","episodeNo":63,"title":"Bigg Boss 20 — Episode 63","date":"2026-11-07","playerUrl":"https://biggboss20.live/video-player/bSMty5Pt61UsyPHOB5djL7z9ZgmNYZPygLsDQt8-7iVNEC03BlEfSSh5j7GQFZsbRXOF49bDlzkBo1BsXc0LT3EAZdE5tbVv6fTCY9DXL5LiU8Tbdu-9v5285TSujDdoaqDy3w7N-GuVd6l5MqyOoJLSLea4uUMFq9nm_qnfEDAw9QpyQCU"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 64)) {
      episodes.push({"id":"bb20-ep64","episodeNo":64,"title":"Bigg Boss 20 — Episode 64","date":"2026-11-08","playerUrl":"https://biggboss20.live/video-player/0WPzOFXFreyiU8Gzq0n94OSycCZ8kMnH7iFWfQkwcwmvocdmm9kWiJCHctdWjF0azWX8FsQ1lFYCYt3VKrbdWOaVljionUxyT98SJmYokiCEcq5cdGoxZjue0K7J3qV3G3hZ99SUz2BgM7Zzh1DI0vINwrz0w9v2ZKFo8zMqD0xZQjKA5r0"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 65)) {
      episodes.push({"id":"bb20-ep65","episodeNo":65,"title":"Bigg Boss 20 — Episode 65","date":"2026-11-09","playerUrl":"https://biggboss20.live/video-player/5Vrcex3NmgyKyr7afhxCe2mAKcVrd7WLGYvL9ww2JNEsGXk6B3E-KNvlgHCtbPICBWUH-SLjNefT_cVSpavtZuABRzGLnCujHVA_eTavWRBgqP0DQoljGMgPYCspt3cRpde9srG5HCWNNA_NA6pRIyqGonMzeqxQPOifHZOPSu0YJQpjrjw"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 66)) {
      episodes.push({"id":"bb20-ep66","episodeNo":66,"title":"Bigg Boss 20 — Episode 66","date":"2026-11-10","playerUrl":"https://biggboss20.live/video-player/2e9pKgOMm7-QALGridkBQGCgt2xEyRCIgeIODoVea1qHaZw8Ex7EE713JD-AfFWIguPcEpM5N0qwYIw4BFVmWDFcvhaXsLTXPjN5GG8PHjNEDjWF9K2GuEvD7wZOugNL4yeVLt0AXIHg08GahjWrdIBX-Mx1YcOWgBpTZndkYXxJVok16LM"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 67)) {
      episodes.push({"id":"bb20-ep67","episodeNo":67,"title":"Bigg Boss 20 — Episode 67","date":"2026-11-11","playerUrl":"https://biggboss20.live/video-player/MmsfVMDJwz2UyfOTrJ7ylT-gcCEUofYvYA4ZQE62iVEb4WKtyUHgtoenn9T4Z8IF-gM5ShQCMZB7apU-0Sc5fi2xna76UT-Flq0Q9FkmZ8X6hNv6YpMlaQXnG3Wh2NEyoF35gkjjln76CjizlcYdRJs6Ac0_J5i2hYh_rTqr0Xos_wobvO4"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 68)) {
      episodes.push({"id":"bb20-ep68","episodeNo":68,"title":"Bigg Boss 20 — Episode 68","date":"2026-11-12","playerUrl":"https://biggboss20.live/video-player/DM1XC4XjIxfb9tS2QYRXI7f81vXXp0id6RzhPZBQkmrZYIyke_NicGWZh5KGGkfFjy-D_ugqC-6Ememh9dmzFk62YQzR-7dSShBswCINRX8Oyr1TsCcPY8J18CzsKe3AtiqtOYB7Te1_z-bfPTwTEAD1jAyX_HE64a1ADk1AWoNem_MOISU"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 70)) {
      episodes.push({"id":"bb20-ep70","episodeNo":70,"title":"Bigg Boss 20 — Episode 70","date":"2026-11-14","playerUrl":"https://biggboss20.live/video-player/EySFY-QrtiDOYZKFP_ajhrwX0VngoqEz87ax-Aa-nDtHtU8sO5S3uuZskytOATaFncDKQM86Mq3-C-DqL4Sa9Cix1qEIP1ZLdlTDzCnmK0KuQ3lRDT80_WuX2vWtgXmzj1y2IjuYVuEsVpixheEPwJjgEAvl0Nh_tMLWGGguovqq3nc2Z68"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 71)) {
      episodes.push({"id":"bb20-ep71","episodeNo":71,"title":"Bigg Boss 20 — Episode 71","date":"2026-11-15","playerUrl":"https://biggboss20.live/video-player/LBhRZsN7axjClfv2MRfPkNs2-Dv5jMEruUfMybtEhP9qxmraoen__txDgw17i7xLdkSaW_oNRhseKsBdG_3NKYP38SmY3h5ridPjIzln9VXaRu3prKguPAVAaGctm0zSVWSd0yDh9t4nd2GZ27tw5Ah7t6lH0i8mbkMvTwoaDDwXHh3iWqY"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 69)) {
      episodes.push({"id":"bb20-ep69","episodeNo":69,"title":"Bigg Boss 20 — Episode 69","date":"2026-11-13","playerUrl":"https://biggboss20.live/video-player/_ISLoZP-3soeHfgrBYTg1sy3qOcYfdv-m_CAhb7x4utKgA19E4V5sh-TNWpVL2IXCFkxtNj_jXr48RZUSCDe3bRV--F0pH_4cbUA8PcZJG1US_lMSkWVXrNbd2IdA1ZQX6E3Uh2SgZQidRJVg_UCsiaNzCYeduZAT8YlBOG6cGiHdo5EdX0"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 46)) {
      episodes.push({"id":"bb20-ep46","episodeNo":46,"title":"Bigg Boss 20 — Episode 46","date":"2026-10-21","playerUrl":"https://biggboss20.live/video-player/Jaz2X452Bl12H1sPkqqC-YrukgnpSgcVUIhBcFGkN2iYnxs8MdR65stIozx0MY9E59acYtFAS5RwzCA6n8E5xg6U5xJsWjQI_GxzyTkXrbHJwkp1Snhcrg7XHe3a_X5coi2ZGOW8cS04n40tdVynsvwxCWfOtQGTd7Myp668tGVXdSiA1u0"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 45)) {
      episodes.push({"id":"bb20-ep45","episodeNo":45,"title":"Bigg Boss 20 — Episode 45","date":"2026-10-20","playerUrl":"https://biggboss20.live/video-player/iQwxviPtmlc9HKiNGgtXRrWJl-cwGz0t7KxxW6ZGWgMeIF2_Myhye8RjSTB5Qw2CP9i1I8paGWNRjMhxG4kXe0fu_NzfoO3eg0uK6dd-iNJiUCCF2gWya6_Jt6Z1ufeyUXG4DbChELr4xUmLhvB0w8BwIm2jbxFhlyVaaMavxSVEboafYfk"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 44)) {
      episodes.push({"id":"bb20-ep44","episodeNo":44,"title":"Bigg Boss 20 — Episode 44","date":"2026-10-19","playerUrl":"https://biggboss20.live/video-player/Cx7JwXqUBUBgfGscOQd6gTIvhp8oN7EYBtxEk-BcZNBSWR_AK2-utvm8hhjbjQ2JmmouY7DW5Qsk3TbBGdHulUhu1LGCX5b2QmegEWOnXcRvvqmSAy80CDgBqUODvWXLUKuquUevhLNMKFkoKQ9-zEPF_f9MH2CiJGbux-epJVFBlERMA4A"});
    }
    if (!episodes.some((ep) => ep.episodeNo === 43)) {
      episodes.push({
        id: "bb20-ep43",
        episodeNo: 43,
        title: "Bigg Boss 20 — Episode 43",
        date: "2026-10-18",
        playerUrl: "https://biggboss20.live/video-player/VVuVMlhlOAEmCH9lt8Hsi023bUY3BFJTyXvFAJDfboSRHbvglpGSxMoqIcLV1ptPLKijdghab_WRLvCWwnFq_oGahLD_vtalKoV3HwmojnAcPJgEdHkRJeD4iUDeW7EUxIiASIn7agFU1mZmGi9Lr94gx9ensyKYckcgggEJyOby1oht7jQ"
      });
    }
    if (!episodes.some((ep) => ep.episodeNo === 42)) {
      episodes.push({
        id: "bb20-ep42",
        episodeNo: 42,
        title: "Bigg Boss 20 — Episode 42",
        date: "2026-10-17",
        playerUrl: "https://biggboss20.live/video-player/bt0unOGnL_hdoroP6gyHb3gGJAOQXUsuTRPy2_qBNMxEiaOjET7-9FWKA8rq-jFWhbGN_M5jpT49VKJ2J7BLsSt38_lBp8nUQTRLjc1z2HdWEtJrvtzKAVdEktSPfmsrSfvfvebvQsLGPr0bMDsQKL1CLbb2gbLrc2ebdM9ivGuFe_J6zSQ"
      });
    }
    if (!episodes.some((ep) => ep.episodeNo === 41)) {
      episodes.push({
        id: "bb20-ep41",
        episodeNo: 41,
        title: "Bigg Boss 20 — Episode 41",
        date: "2026-10-16",
        playerUrl: "https://biggboss20.live/video-player/35tIxjZ9n-_U5vgz6yxU9s02j_tGVpwPTI6B4ccXqIV4nFkplPHiR-OGL8hLqZTHN36RbKcgtoJ5wySdN-g8qwrX0Av6QG51KTyaeG5dsJZt9xqJUMrWvy6bXmFq_iHo-ugVdl4UU8iyV4cAlAi1bnpYQmcvNbOnCSRxjU1aNJDX1S5zJX8"
      });
    }
    if (!episodes.some((ep) => ep.episodeNo === 40)) {
      episodes.push({
        id: "bb20-ep40",
        episodeNo: 40,
        title: "Bigg Boss 20 — Episode 40",
        date: "2026-10-15",
        playerUrl: "https://biggboss20.live/video-player/UFCu16Lgpj8h4xP-VtrVSr1YQ-V_1wm71YbNUONfBmqRIVOk17twlFmuLxKZn7ZbTVW4EcJADCM54xUkwE9QZ9fD-zAmOKZqEWf6egS14PFS2JuNy2FRTIdM-UDV_sEypvmQUgdZoC9gBb-8WL5jtK52HTNSFRxlAGpG7jAoLYukpqAdjPc"
      });
    }
    if (!episodes.some((ep) => ep.episodeNo === 28)) {
      episodes.push({
        id: "bb20-ep28",
        episodeNo: 28,
        title: "Bigg Boss 20 — Episode 28",
        date: "2026-10-03",
        playerUrl: "https://articleweb.xyz/vid/gofile.php?id=bCQt4ecbb1FBcw"
      });
    }
    if (!episodes.some((ep) => ep.episodeNo === 39)) {
      episodes.push({
        id: "bb20-ep39",
        episodeNo: 39,
        title: "Bigg Boss 20 — Episode 39",
        date: "2026-10-14",
        playerUrl: "https://biggboss20.live/video-player/Kqx9IdhTKBmX515Fqn2BMdAUtdcS4vj0EIWr3CIDmcw-LZbXDEJZ5UFuZu7zj9kjn0bqqu-iCKYhmAJMFbET4T3Qe-zoTAEz5Vfe1-FtZ6YdxEL_ChNgnDfxgHq_GxvP76sIjlNeib5agFB5pzRkNSMSMyciW3JaNwXy-dQq4-xOSoEUWjo"
      });
    }
    if (!episodes.some((ep) => ep.episodeNo === 38)) {
      episodes.push({
        id: "bb20-ep38",
        episodeNo: 38,
        title: "Bigg Boss 20 — Episode 38",
        date: "2026-10-13",
        playerUrl: "https://biggboss20.live/video-player/VJ18YobVTvx6Xp7arvkkjb1LeiPziDI7vZY2ZcenwHvjYGB6tizkq4J7Pe5S_UsPS3uKqbsbRTx1iudixVQ7hiC6H-fn7xxSBiAJl-P-PxS_b1EMs5X1yudp0R9o30S-gVreOMdYhv8MfLEa7m2hk4gZvgA8-e6Dpm78FgDAETCuEgbBvbw"
      });
    }
    if (!episodes.some((ep) => ep.episodeNo === 35)) {
      episodes.push({
        id: "bb20-ep35",
        episodeNo: 35,
        title: "Bigg Boss 20 — Episode 35",
        date: "2026-10-10",
        playerUrl: "https://biggboss20.live/video-player/N6MGtnn213YXuiyMEAfUbX_MzsP6TbM5ffwcE-zJaKB-3taP5G_JopdWMVK7By9evGQUPCFOSLiOJ_3lvcCDe0E3OlcCgba8a8qmfZv7jQgAaaUay1mT3bxDfQNHLVEi2WTMUTCncpsuq_YZ_zDA1UI112TohtRuuZ8kNFcLOkkoK2JatOI"
      });
    }
    return episodes.sort((a,b)=>b.episodeNo-a.episodeNo);
  }catch{
    return [
      {"id":"bb20-ep58","episodeNo":58,"title":"Bigg Boss 20 — Episode 58","date":"2026-11-02","playerUrl":"https://biggboss20.live/video-player/1yVByfKeUZdAvsvzgwYFR2kX4anPDQQjc2FsboojyNNaPUj4Et6xvOeA4QDoHC5pe6mK7w0ShLTw-PvTY6t4tSZ6dxwJbzWVCOo9ELCldwyORTTt6duXkYMfZ1CJ3vJ5wyByNxYWgLQB7TB9ArWs05IuZkgwRA3eCwcvihknCqOyr8UrLHs"},
      {"id":"bb20-ep56","episodeNo":56,"title":"Bigg Boss 20 — Episode 56","date":"2026-10-31","playerUrl":"https://biggboss20.live/video-player/FIxrCYER2BzmYqCUIrm8wfKPYh4QPqTUhz9t3xAN7LsW_YXx8TJaCZqHYaEHi3LmLIUDSqV5NY7fBvtbJpa3U6_ih9tITYS_noR1MPzOazwn3Fn1KVqbzD0_ix5FNAu7bnm1QRNh1DH9UtXF4oVq87H76iHogqb0mwQ7qU6n83SOo2_N9RM"},
      {"id":"bb20-ep55","episodeNo":55,"title":"Bigg Boss 20 — Episode 55","date":"2026-10-30","playerUrl":"https://biggboss20.live/video-player/vJUi_ecVX096TS23d6BgxBcO8BBdjql3Y8Dm7J9QHt1CDgWcqC0rfJXbC9_o06oApOA_GtgV5KVH6o0RvGcXErmspHJiJfIDb5xIPTkeGNUGhHNrC1MmHFHYj2Uerm5x7LolnvI95WTBMncfWyd-e0wefeBrJISfZ11IOl4YHBhXQc8x3sU"},
      {"id":"bb20-ep54","episodeNo":54,"title":"Bigg Boss 20 — Episode 54","date":"2026-10-29","playerUrl":"https://biggboss20.live/video-player/n8JYlC4EjV_NAqFbBBcKkWGXmS7mE47WHH8ab_qoJ2PoX8I9k8WoNzqiSz5k06yuJULYLpWMkeQJ9HJVnl6eU_TA9mpa0Z0ae6-62vPq57cnI62aQLWli9LZO8NBmUR0FNBhhgNjAOz5Fql8kH5NzORuFBD112wcmOzTv6ZGId2YikxiZsw"},
      {"id":"bb20-ep53","episodeNo":53,"title":"Bigg Boss 20 — Episode 53","date":"2026-10-28","playerUrl":"https://biggboss20.live/video-player/MsbAviOxcFtV7c8e21x7gmREUC3a6sS1a4g-sdp36zFOq1Ez_PjJWwlVsuwDZEGmRQr57DAC5MiVSvG77Yt9n6faTnmhZUT_4uUJh5fi5ViOquQ3crvKEPjYsyeHe7eCN3CTCQ1w-5V87lL4LVi7QEBIKl4z8emKd1SCLvQoPOdB26BQAfc"},
      {"id":"bb20-ep52","episodeNo":52,"title":"Bigg Boss 20 — Episode 52","date":"2026-10-27","playerUrl":"https://biggboss20.live/video-player/yoheML4H7cVdUIfgpiVA646id-kOlngm3-95uaraNG7Jf2xx0_yCSCP_0R3KHoKkH24JxTAJUvrsMsRuk_K9y8QHodLu_xlUFtQq44zqB63N-h_S6vXj6QtQxoORrBfBEP5NFvoAusy-NAIjOD5VCYtnULVR5_ysoV_QRr8mPHYCcbAY9WI"},
      {"id":"bb20-ep49","episodeNo":49,"title":"Bigg Boss 20 — Episode 49","date":"2026-10-24","playerUrl":"https://biggboss20.live/video-player/hpmsksZmJt1qEpVJq_SO4vIXFDwTVtHLv45VHrkDOBiRUPiKnT8s2EcAesN25BWn8q6__i9hlgXYDEq-X1jSXQV2riHp1czumsmPh8sJJCYq-N3yzcqVQXRbpNseLlYGJ_1e0WBPpWosmmPohYQ3ODpq6lnAsKQfB5Bh1De8R7d6t5Lapl8"},
      {"id":"bb20-ep48","episodeNo":48,"title":"Bigg Boss 20 — Episode 48","date":"2026-10-23","playerUrl":"https://biggboss20.live/video-player/g45wHFY7MmE7krDXj3u8t3nF0EZpCkkeYCF_yqG0-7j88ZgPmL5zfBgXoMZxErC4aTZ_Th3-FiUXkOkFqs2ZoXMo0jhE0R8WE1eRAasUVw9ROVWdkQVGZ7Wbwve9TsNfDlQKchuT13KUK2uy_q2JEFOwP-QcUGUkG8xqd4D1PRKU1AyaUAU"},
      {"id":"bb20-ep47","episodeNo":47,"title":"Bigg Boss 20 — Episode 47","date":"2026-10-22","playerUrl":"https://biggboss20.live/video-player/ZF7iJtpvVC45es_oU-4z3rHkBr6PT0sgpL16MZpY_2PfMfv__m84SsfrExs72OnxkFCrIy-6Hn1A9dersn5kRix9PW8qQgIGcGv5E8tpvW9AL7t0946PLQoGOJsE96PPGhw1Yq1zB7V0arLspW3njIXIckKWdlHOCfrGmkXStkwT6NixRe0"},
      {"id":"bb20-ep46","episodeNo":46,"title":"Bigg Boss 20 — Episode 46","date":"2026-10-21","playerUrl":"https://biggboss20.live/video-player/Jaz2X452Bl12H1sPkqqC-YrukgnpSgcVUIhBcFGkN2iYnxs8MdR65stIozx0MY9E59acYtFAS5RwzCA6n8E5xg6U5xJsWjQI_GxzyTkXrbHJwkp1Snhcrg7XHe3a_X5coi2ZGOW8cS04n40tdVynsvwxCWfOtQGTd7Myp668tGVXdSiA1u0"},
      {"id":"bb20-ep45","episodeNo":45,"title":"Bigg Boss 20 — Episode 45","date":"2026-10-20","playerUrl":"https://biggboss20.live/video-player/iQwxviPtmlc9HKiNGgtXRrWJl-cwGz0t7KxxW6ZGWgMeIF2_Myhye8RjSTB5Qw2CP9i1I8paGWNRjMhxG4kXe0fu_NzfoO3eg0uK6dd-iNJiUCCF2gWya6_Jt6Z1ufeyUXG4DbChELr4xUmLhvB0w8BwIm2jbxFhlyVaaMavxSVEboafYfk"},
      {"id":"bb20-ep44","episodeNo":44,"title":"Bigg Boss 20 — Episode 44","date":"2026-10-19","playerUrl":"https://biggboss20.live/video-player/Cx7JwXqUBUBgfGscOQd6gTIvhp8oN7EYBtxEk-BcZNBSWR_AK2-utvm8hhjbjQ2JmmouY7DW5Qsk3TbBGdHulUhu1LGCX5b2QmegEWOnXcRvvqmSAy80CDgBqUODvWXLUKuquUevhLNMKFkoKQ9-zEPF_f9MH2CiJGbux-epJVFBlERMA4A"},
      {
        id: "bb20-ep43",
        episodeNo: 43,
        title: "Bigg Boss 20 — Episode 43",
        date: "2026-10-18",
        playerUrl: "https://biggboss20.live/video-player/VVuVMlhlOAEmCH9lt8Hsi023bUY3BFJTyXvFAJDfboSRHbvglpGSxMoqIcLV1ptPLKijdghab_WRLvCWwnFq_oGahLD_vtalKoV3HwmojnAcPJgEdHkRJeD4iUDeW7EUxIiASIn7agFU1mZmGi9Lr94gx9ensyKYckcgggEJyOby1oht7jQ"
      },
      {
        id: "bb20-ep42",
        episodeNo: 42,
        title: "Bigg Boss 20 — Episode 42",
        date: "2026-10-17",
        playerUrl: "https://biggboss20.live/video-player/bt0unOGnL_hdoroP6gyHb3gGJAOQXUsuTRPy2_qBNMxEiaOjET7-9FWKA8rq-jFWhbGN_M5jpT49VKJ2J7BLsSt38_lBp8nUQTRLjc1z2HdWEtJrvtzKAVdEktSPfmsrSfvfvebvQsLGPr0bMDsQKL1CLbb2gbLrc2ebdM9ivGuFe_J6zSQ"
      },
      {
        id: "bb20-ep41",
        episodeNo: 41,
        title: "Bigg Boss 20 — Episode 41",
        date: "2026-10-16",
        playerUrl: "https://biggboss20.live/video-player/35tIxjZ9n-_U5vgz6yxU9s02j_tGVpwPTI6B4ccXqIV4nFkplPHiR-OGL8hLqZTHN36RbKcgtoJ5wySdN-g8qwrX0Av6QG51KTyaeG5dsJZt9xqJUMrWvy6bXmFq_iHo-ugVdl4UU8iyV4cAlAi1bnpYQmcvNbOnCSRxjU1aNJDX1S5zJX8"
      },
      {
        id: "bb20-ep40",
        episodeNo: 40,
        title: "Bigg Boss 20 — Episode 40",
        date: "2026-10-15",
        playerUrl: "https://biggboss20.live/video-player/UFCu16Lgpj8h4xP-VtrVSr1YQ-V_1wm71YbNUONfBmqRIVOk17twlFmuLxKZn7ZbTVW4EcJADCM54xUkwE9QZ9fD-zAmOKZqEWf6egS14PFS2JuNy2FRTIdM-UDV_sEypvmQUgdZoC9gBb-8WL5jtK52HTNSFRxlAGpG7jAoLYukpqAdjPc"
      },
      {
        id: "bb20-ep39",
        episodeNo: 39,
        title: "Bigg Boss 20 — Episode 39",
        date: "2026-10-14",
        playerUrl: "https://biggboss20.live/video-player/Kqx9IdhTKBmX515Fqn2BMdAUtdcS4vj0EIWr3CIDmcw-LZbXDEJZ5UFuZu7zj9kjn0bqqu-iCKYhmAJMFbET4T3Qe-zoTAEz5Vfe1-FtZ6YdxEL_ChNgnDfxgHq_GxvP76sIjlNeib5agFB5pzRkNSMSMyciW3JaNwXy-dQq4-xOSoEUWjo"
      },
      {
        id: "bb20-ep38",
        episodeNo: 38,
        title: "Bigg Boss 20 — Episode 38",
        date: "2026-10-13",
        playerUrl: "https://biggboss20.live/video-player/VJ18YobVTvx6Xp7arvkkjb1LeiPziDI7vZY2ZcenwHvjYGB6tizkq4J7Pe5S_UsPS3uKqbsbRTx1iudixVQ7hiC6H-fn7xxSBiAJl-P-PxS_b1EMs5X1yudp0R9o30S-gVreOMdYhv8MfLEa7m2hk4gZvgA8-e6Dpm78FgDAETCuEgbBvbw"
      },
      {
        id: "bb20-ep37",
        episodeNo: 37,
        title: "Bigg Boss 20 — Episode 37",
        date: "2026-10-12",
        playerUrl: "https://biggboss20.live/video-player/8xGQCf6-O9bg0E_bCcT0mrkuf5vHVu_4C6hzLF5gEKluz96uZcuTNu4-tn4q29FC9c0cH6PgoihvhB1jwdUrWj2MnniJjJNg7_TT-JX_Uq8xmbNJSGd4zW5pMOah4CRhMeAXnQHaer1PyE9lb8K1FrwcrAZU5VtF72X0rPIPImn0FB3VgvM"
      },
      {
        id: "bb20-ep36",
        episodeNo: 36,
        title: "Bigg Boss 20 — Episode 36",
        date: "2026-10-11",
        playerUrl: "https://biggboss20.live/video-player/y6oev8-gwLQ2mNvkSJUY5nyK8ZN5W_HNgv_MYLKFjjtk5bZ5U_F3sywK_e4RKjaO_4raW6D32yOkhgWox1vZu0cvG2252j5kOLnqadu0B0B7ksicX2mkWU2bms5YUpKxES6Q79YZh1L6KhgcA8EA65LdHMPZT4yjkYp1HaUsH_QIJJ88LVU"
      },
      {
        id: "bb20-ep35",
        episodeNo: 35,
        title: "Bigg Boss 20 — Episode 35",
        date: "2026-10-10",
        playerUrl: "https://biggboss20.live/video-player/N6MGtnn213YXuiyMEAfUbX_MzsP6TbM5ffwcE-zJaKB-3taP5G_JopdWMVK7By9evGQUPCFOSLiOJ_3lvcCDe0E3OlcCgba8a8qmfZv7jQgAaaUay1mT3bxDfQNHLVEi2WTMUTCncpsuq_YZ_zDA1UI112TohtRuuZ8kNFcLOkkoK2JatOI"
      },
      {
        id: "bb20-ep28",
        episodeNo: 28,
        title: "Bigg Boss 20 — Episode 28",
        date: "2026-10-03",
        playerUrl: "https://articleweb.xyz/vid/gofile.php?id=bCQt4ecbb1FBcw"
      }
    ];
  }
}

function db(){
  return process.env.DATABASE_URL ? neon(process.env.DATABASE_URL) : null;
}

const SOURCE_URL_MIGRATIONS: Record<number, string> = {
  56: "https://biggboss20.live/video-player/FIxrCYER2BzmYqCUIrm8wfKPYh4QPqTUhz9t3xAN7LsW_YXx8TJaCZqHYaEHi3LmLIUDSqV5NY7fBvtbJpa3U6_ih9tITYS_noR1MPzOazwn3Fn1KVqbzD0_ix5FNAu7bnm1QRNh1DH9UtXF4oVq87H76iHogqb0mwQ7qU6n83SOo2_N9RM",
  55: "https://biggboss20.live/video-player/vJUi_ecVX096TS23d6BgxBcO8BBdjql3Y8Dm7J9QHt1CDgWcqC0rfJXbC9_o06oApOA_GtgV5KVH6o0RvGcXErmspHJiJfIDb5xIPTkeGNUGhHNrC1MmHFHYj2Uerm5x7LolnvI95WTBMncfWyd-e0wefeBrJISfZ11IOl4YHBhXQc8x3sU",
  54: "https://biggboss20.live/video-player/n8JYlC4EjV_NAqFbBBcKkWGXmS7mE47WHH8ab_qoJ2PoX8I9k8WoNzqiSz5k06yuJULYLpWMkeQJ9HJVnl6eU_TA9mpa0Z0ae6-62vPq57cnI62aQLWli9LZO8NBmUR0FNBhhgNjAOz5Fql8kH5NzORuFBD112wcmOzTv6ZGId2YikxiZsw",
  53: "https://biggboss20.live/video-player/MsbAviOxcFtV7c8e21x7gmREUC3a6sS1a4g-sdp36zFOq1Ez_PjJWwlVsuwDZEGmRQr57DAC5MiVSvG77Yt9n6faTnmhZUT_4uUJh5fi5ViOquQ3crvKEPjYsyeHe7eCN3CTCQ1w-5V87lL4LVi7QEBIKl4z8emKd1SCLvQoPOdB26BQAfc",
  52: "https://biggboss20.live/video-player/yoheML4H7cVdUIfgpiVA646id-kOlngm3-95uaraNG7Jf2xx0_yCSCP_0R3KHoKkH24JxTAJUvrsMsRuk_K9y8QHodLu_xlUFtQq44zqB63N-h_S6vXj6QtQxoORrBfBEP5NFvoAusy-NAIjOD5VCYtnULVR5_ysoV_QRr8mPHYCcbAY9WI",
  51: "https://biggboss20.live/video-player/Ww_1D5Q8MuFIIbKiJDpSwsO6W198_1YamgY4iJwokbUuoC9CypckzuBz48lYAvAuqhNniTDi-7Z0HNIUwF1u0HpeNfhvjxvEXAQ9a-cq_5M4OIry6j_lFkM7qqD1ibuXHI-80K4NDh97eAY-YwZx-V0HljRdssk-JYK2oyp8kk2Q6gAeFwQ",
  50: "https://biggboss20.live/video-player/xYQbaYDHCeWUzEQAX8ZTKjXahvt8GIREDzoUe5lOXAUuwsmkMdqY1n4CF9nGviCdNgw0VkPU7JHWwhp_X7I-ZnOH95K8z3aVLoG8aHcEyXFrvhcnhaWlUHDpc5k2Aay_ENxARjZQfrmU4_TjF__FbZFDnOuAljfOIl9Cd754t3c-TjDBw_A",
  49: "https://biggboss20.live/video-player/hpmsksZmJt1qEpVJq_SO4vIXFDwTVtHLv45VHrkDOBiRUPiKnT8s2EcAesN25BWn8q6__i9hlgXYDEq-X1jSXQV2riHp1czumsmPh8sJJCYq-N3yzcqVQXRbpNseLlYGJ_1e0WBPpWosmmPohYQ3ODpq6lnAsKQfB5Bh1De8R7d6t5Lapl8",
  48: "https://biggboss20.live/video-player/g45wHFY7MmE7krDXj3u8t3nF0EZpCkkeYCF_yqG0-7j88ZgPmL5zfBgXoMZxErC4aTZ_Th3-FiUXkOkFqs2ZoXMo0jhE0R8WE1eRAasUVw9ROVWdkQVGZ7Wbwve9TsNfDlQKchuT13KUK2uy_q2JEFOwP-QcUGUkG8xqd4D1PRKU1AyaUAU",
  47: "https://biggboss20.live/video-player/ZF7iJtpvVC45es_oU-4z3rHkBr6PT0sgpL16MZpY_2PfMfv__m84SsfrExs72OnxkFCrIy-6Hn1A9dersn5kRix9PW8qQgIGcGv5E8tpvW9AL7t0946PLQoGOJsE96PPGhw1Yq1zB7V0arLspW3njIXIckKWdlHOCfrGmkXStkwT6NixRe0",
  46: "https://biggboss20.live/video-player/Jaz2X452Bl12H1sPkqqC-YrukgnpSgcVUIhBcFGkN2iYnxs8MdR65stIozx0MY9E59acYtFAS5RwzCA6n8E5xg6U5xJsWjQI_GxzyTkXrbHJwkp1Snhcrg7XHe3a_X5coi2ZGOW8cS04n40tdVynsvwxCWfOtQGTd7Myp668tGVXdSiA1u0",
  45: "https://biggboss20.live/video-player/iQwxviPtmlc9HKiNGgtXRrWJl-cwGz0t7KxxW6ZGWgMeIF2_Myhye8RjSTB5Qw2CP9i1I8paGWNRjMhxG4kXe0fu_NzfoO3eg0uK6dd-iNJiUCCF2gWya6_Jt6Z1ufeyUXG4DbChELr4xUmLhvB0w8BwIm2jbxFhlyVaaMavxSVEboafYfk",
  44: "https://biggboss20.live/video-player/Cx7JwXqUBUBgfGscOQd6gTIvhp8oN7EYBtxEk-BcZNBSWR_AK2-utvm8hhjbjQ2JmmouY7DW5Qsk3TbBGdHulUhu1LGCX5b2QmegEWOnXcRvvqmSAy80CDgBqUODvWXLUKuquUevhLNMKFkoKQ9-zEPF_f9MH2CiJGbux-epJVFBlERMA4A",
  43: "https://biggboss20.live/video-player/VVuVMlhlOAEmCH9lt8Hsi023bUY3BFJTyXvFAJDfboSRHbvglpGSxMoqIcLV1ptPLKijdghab_WRLvCWwnFq_oGahLD_vtalKoV3HwmojnAcPJgEdHkRJeD4iUDeW7EUxIiASIn7agFU1mZmGi9Lr94gx9ensyKYckcgggEJyOby1oht7jQ",
  42: "https://biggboss20.live/video-player/bt0unOGnL_hdoroP6gyHb3gGJAOQXUsuTRPy2_qBNMxEiaOjET7-9FWKA8rq-jFWhbGN_M5jpT49VKJ2J7BLsSt38_lBp8nUQTRLjc1z2HdWEtJrvtzKAVdEktSPfmsrSfvfvebvQsLGPr0bMDsQKL1CLbb2gbLrc2ebdM9ivGuFe_J6zSQ",
  41: "https://biggboss20.live/video-player/35tIxjZ9n-_U5vgz6yxU9s02j_tGVpwPTI6B4ccXqIV4nFkplPHiR-OGL8hLqZTHN36RbKcgtoJ5wySdN-g8qwrX0Av6QG51KTyaeG5dsJZt9xqJUMrWvy6bXmFq_iHo-ugVdl4UU8iyV4cAlAi1bnpYQmcvNbOnCSRxjU1aNJDX1S5zJX8",
  40: "https://biggboss20.live/video-player/UFCu16Lgpj8h4xP-VtrVSr1YQ-V_1wm71YbNUONfBmqRIVOk17twlFmuLxKZn7ZbTVW4EcJADCM54xUkwE9QZ9fD-zAmOKZqEWf6egS14PFS2JuNy2FRTIdM-UDV_sEypvmQUgdZoC9gBb-8WL5jtK52HTNSFRxlAGpG7jAoLYukpqAdjPc",
  39: "https://biggboss20.live/video-player/Kqx9IdhTKBmX515Fqn2BMdAUtdcS4vj0EIWr3CIDmcw-LZbXDEJZ5UFuZu7zj9kjn0bqqu-iCKYhmAJMFbET4T3Qe-zoTAEz5Vfe1-FtZ6YdxEL_ChNgnDfxgHq_GxvP76sIjlNeib5agFB5pzRkNSMSMyciW3JaNwXy-dQq4-xOSoEUWjo",
  38: "https://biggboss20.live/video-player/VJ18YobVTvx6Xp7arvkkjb1LeiPziDI7vZY2ZcenwHvjYGB6tizkq4J7Pe5S_UsPS3uKqbsbRTx1iudixVQ7hiC6H-fn7xxSBiAJl-P-PxS_b1EMs5X1yudp0R9o30S-gVreOMdYhv8MfLEa7m2hk4gZvgA8-e6Dpm78FgDAETCuEgbBvbw",
  37: "https://biggboss20.live/video-player/8xGQCf6-O9bg0E_bCcT0mrkuf5vHVu_4C6hzLF5gEKluz96uZcuTNu4-tn4q29FC9c0cH6PgoihvhB1jwdUrWj2MnniJjJNg7_TT-JX_Uq8xmbNJSGd4zW5pMOah4CRhMeAXnQHaer1PyE9lb8K1FrwcrAZU5VtF72X0rPIPImn0FB3VgvM",
  36: "https://biggboss20.live/video-player/y6oev8-gwLQ2mNvkSJUY5nyK8ZN5W_HNgv_MYLKFjjtk5bZ5U_F3sywK_e4RKjaO_4raW6D32yOkhgWox1vZu0cvG2252j5kOLnqadu0B0B7ksicX2mkWU2bms5YUpKxES6Q79YZh1L6KhgcA8EA65LdHMPZT4yjkYp1HaUsH_QIJJ88LVU",
  35: "https://biggboss20.live/video-player/N6MGtnn213YXuiyMEAfUbX_MzsP6TbM5ffwcE-zJaKB-3taP5G_JopdWMVK7By9evGQUPCFOSLiOJ_3lvcCDe0E3OlcCgba8a8qmfZv7jQgAaaUay1mT3bxDfQNHLVEi2WTMUTCncpsuq_YZ_zDA1UI112TohtRuuZ8kNFcLOkkoK2JatOI",
  34: "https://articleweb.xyz/vid/gofile.php?id=OqcxbMRgquqg3w",
  33: "https://articleweb.xyz/vid/gofile.php?id=Ni4VUaMQbP97ww",
  32: "https://articleweb.xyz/vid/gofile.php?id=vorh1TQ1qAvmEg",
  31: "https://articleweb.xyz/vid/gofile.php?id=awIT7U3qcY13_w",
  30: "https://articleweb.xyz/vid/gofile.php?id=FPpOkRJdo1sToA",
  29: "https://articleweb.xyz/vid/gofile.php?id=iAXzDcKk-GkA0A",
  28: "https://articleweb.xyz/vid/gofile.php?id=bCQt4ecbb1FBcw",
  14: "https://articleweb.xyz/vid/gofile.php?id=c_o1kLYy0mLtPA",
  15: "https://articleweb.xyz/vid/gofile.php?id=88YgNUCmaUzK2w",
  16: "https://articleweb.xyz/vid/gofile.php?id=yUsNPNBn98TdeQ",
  17: "https://articleweb.xyz/vid/gofile.php?id=LFz4HJAS924syA",
  18: "https://articleweb.xyz/vid/gofile.php?id=DZyVommnhMBrPw",
  19: "https://articleweb.xyz/vid/gofile.php?id=wJc__5OC63W9DA",
  20: "https://articleweb.xyz/vid/gofile.php?id=89pbEp1i_zhi1g",
  21: "https://articleweb.xyz/vid/gofile.php?id=OfhO74WIGZrj2Q",
  22: "https://articleweb.xyz/vid/gofile.php?id=jjDh0ejkvVJtKw",
  23: "https://articleweb.xyz/vid/gofile.php?id=_xPpLZssg6ZFCQ"
};

async function ensureTable(sql:any){
  await sql`CREATE TABLE IF NOT EXISTS episodes (
    id TEXT PRIMARY KEY,
    episode_no INTEGER NOT NULL,
    title TEXT NOT NULL,
    date TEXT NOT NULL,
    player_url TEXT NOT NULL
  )`;
}

export async function getEpisodes():Promise<Episode[]>{
  const sql=db();
  if(!sql) return fileEpisodes();

  await ensureTable(sql);

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep58', 58, 'Bigg Boss 20 — Episode 58', '2026-11-02', 'https://biggboss20.live/video-player/1yVByfKeUZdAvsvzgwYFR2kX4anPDQQjc2FsboojyNNaPUj4Et6xvOeA4QDoHC5pe6mK7w0ShLTw-PvTY6t4tSZ6dxwJbzWVCOo9ELCldwyORTTt6duXkYMfZ1CJ3vJ5wyByNxYWgLQB7TB9ArWs05IuZkgwRA3eCwcvihknCqOyr8UrLHs')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep57', 57, 'Bigg Boss 20 — Episode 57', '2026-11-01', 'https://biggboss20.live/video-player/kwyTkt6T-HxXHCccN9VuZKTjR4SWecIu9un3wGfX02ja00lt5lK7BR7mqhYZ16YUxqZ2UK3G0gj3nVlFlFEnyXYI6DZ5MUwGnQ1oAQp3SGwV9kCI_2aUsUXpgU0w-HB9Yc95mTdwHvE_75wUtvXcWqaNx0u5oIEwD672HotsLy_4T677FQE')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep59', 59, 'Bigg Boss 20 — Episode 59', '2026-11-03', 'https://biggboss20.live/video-player/qHllbpVF8kEpY796tGMEbJU1EGz_UP5Bhg92-IrGofhfGGAcuugzDVm43XZKi-t12LdlYK7C-ehePqQ92Bc1LPO_70BcPYaRxHoavspRSPR80LSdqVvteV2z8mI-zeqIpIIEdSD5nMn_EGtBzSHQj0uVnNj9fIb0rUL5GlgAWVzBNeIWrX8')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep60', 60, 'Bigg Boss 20 — Episode 60', '2026-11-04', 'https://biggboss20.live/video-player/SYu4rPwiXjnA-dBPRdwu3JIX_6ydYn80J49LIe_QwKEefdNeJ0RPupl2FxmBVaZ5tpVWMknHP24ttpL05BlQdMFYCNykCn92ubCMEtoSWWooF3M2WOgkEurEC6dOb_O0gUZBXallO344jpnSbKHLe1tAplLIh33c08eWgKzcAVc5sHPX_wE')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep61', 61, 'Bigg Boss 20 — Episode 61', '2026-11-05', 'https://biggboss20.live/video-player/M_j6QUhhJJqDD_XonVubPpKC9spmuDp3JO_FB9vDvcATpML4c9B0d7u7oNXZ4W7scM-tBloPWUDebZjGBdiOO_c5drVuTN-vRu-3po6HAzIHEG1FBcJdzaHxhI0k7pHD7wK50ZwM730lTdXEu7IKuhdLClqVFcMBSeb5x4oddXKNwd_7u1Q')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep62', 62, 'Bigg Boss 20 — Episode 62', '2026-11-06', 'https://biggboss20.live/video-player/f-emNGZYzNx1wU5RMj2MwaoxkVg-BwGx_pmCN19yS4brCChUh7SDZHi7vB2B-PY0xTvFiRbG8frBpVedlL_ruoaULRoiTYZ3pwh6bVTatmC8lmf7i0sF8OqAi4aMri0vSyhr0eoLA4hbj7n5XAW39CnGEgD2lfT5n25fGrrPfJi9ZHZReHg')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep63', 63, 'Bigg Boss 20 — Episode 63', '2026-11-07', 'https://biggboss20.live/video-player/bSMty5Pt61UsyPHOB5djL7z9ZgmNYZPygLsDQt8-7iVNEC03BlEfSSh5j7GQFZsbRXOF49bDlzkBo1BsXc0LT3EAZdE5tbVv6fTCY9DXL5LiU8Tbdu-9v5285TSujDdoaqDy3w7N-GuVd6l5MqyOoJLSLea4uUMFq9nm_qnfEDAw9QpyQCU')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep64', 64, 'Bigg Boss 20 — Episode 64', '2026-11-08', 'https://biggboss20.live/video-player/0WPzOFXFreyiU8Gzq0n94OSycCZ8kMnH7iFWfQkwcwmvocdmm9kWiJCHctdWjF0azWX8FsQ1lFYCYt3VKrbdWOaVljionUxyT98SJmYokiCEcq5cdGoxZjue0K7J3qV3G3hZ99SUz2BgM7Zzh1DI0vINwrz0w9v2ZKFo8zMqD0xZQjKA5r0')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep65', 65, 'Bigg Boss 20 — Episode 65', '2026-11-09', 'https://biggboss20.live/video-player/5Vrcex3NmgyKyr7afhxCe2mAKcVrd7WLGYvL9ww2JNEsGXk6B3E-KNvlgHCtbPICBWUH-SLjNefT_cVSpavtZuABRzGLnCujHVA_eTavWRBgqP0DQoljGMgPYCspt3cRpde9srG5HCWNNA_NA6pRIyqGonMzeqxQPOifHZOPSu0YJQpjrjw')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep66', 66, 'Bigg Boss 20 — Episode 66', '2026-11-10', 'https://biggboss20.live/video-player/2e9pKgOMm7-QALGridkBQGCgt2xEyRCIgeIODoVea1qHaZw8Ex7EE713JD-AfFWIguPcEpM5N0qwYIw4BFVmWDFcvhaXsLTXPjN5GG8PHjNEDjWF9K2GuEvD7wZOugNL4yeVLt0AXIHg08GahjWrdIBX-Mx1YcOWgBpTZndkYXxJVok16LM')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep67', 67, 'Bigg Boss 20 — Episode 67', '2026-11-11', 'https://biggboss20.live/video-player/MmsfVMDJwz2UyfOTrJ7ylT-gcCEUofYvYA4ZQE62iVEb4WKtyUHgtoenn9T4Z8IF-gM5ShQCMZB7apU-0Sc5fi2xna76UT-Flq0Q9FkmZ8X6hNv6YpMlaQXnG3Wh2NEyoF35gkjjln76CjizlcYdRJs6Ac0_J5i2hYh_rTqr0Xos_wobvO4')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep68', 68, 'Bigg Boss 20 — Episode 68', '2026-11-12', 'https://biggboss20.live/video-player/DM1XC4XjIxfb9tS2QYRXI7f81vXXp0id6RzhPZBQkmrZYIyke_NicGWZh5KGGkfFjy-D_ugqC-6Ememh9dmzFk62YQzR-7dSShBswCINRX8Oyr1TsCcPY8J18CzsKe3AtiqtOYB7Te1_z-bfPTwTEAD1jAyX_HE64a1ADk1AWoNem_MOISU')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep70', 70, 'Bigg Boss 20 — Episode 70', '2026-11-14', 'https://biggboss20.live/video-player/EySFY-QrtiDOYZKFP_ajhrwX0VngoqEz87ax-Aa-nDtHtU8sO5S3uuZskytOATaFncDKQM86Mq3-C-DqL4Sa9Cix1qEIP1ZLdlTDzCnmK0KuQ3lRDT80_WuX2vWtgXmzj1y2IjuYVuEsVpixheEPwJjgEAvl0Nh_tMLWGGguovqq3nc2Z68')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep73', 73, 'Bigg Boss 20 — Episode 73', '2026-11-17', 'https://biggboss20.live/video-player/Gq9ykHFmu9_c5qlgwkwYvSt4Xg4bqMc8wg6d9snLnONM5LvpFHcZmO8tQSe734uFyTWO_n1nacuEi9zE3sMrIQQQVyra4oRQuibWpMW1jNz8XZIXc-lSsqpwSq4506C6-Hjyw43Fpeo2xqa6O0tHzNcH1H6wIjzV0LfXklX4A3HfXV_V-5o')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep74', 74, 'Bigg Boss 20 — Episode 74', '2026-11-18', 'https://biggboss20.live/video-player/7XBaEwnH-hwPFFBdq9J-SiQJX51VjaieqjpFnXyC-Ba_QyGXJDLEmoJDRrGF8dICnsfzf1TzQhT6e24QtOcFCwrE5SC4E4rrnZ0uEtwmvnfY_k55ijWTIQJwMr7jM2Zf33E4MjuNHJrw4dJtJ6O1H0jA89mqXmUrGK5k40W60ZxKoJNfEEU')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep75', 75, 'Bigg Boss 20 — Episode 75', '2026-11-19', 'https://biggboss20.live/video-player/gzRXQA_cY4J0QPpC_BfQpCLeqb7-7cOKu84EjS5USzj0E4RMVWXTJNLKvn8EjxDaCwXpsuGRfuM95oPRScy5PuqvkXC9zlNbh8gBtR6TzvqW3QI8BYfSK9ADgdjGdnmPCa_lWWLPezcsrVhOy2iaoulf9rhh1oqak824aoEIifSyYdcOkuQ')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep76', 76, 'Bigg Boss 20 — Episode 76', '2026-11-20', 'https://biggboss20.live/video-player/xK32Rrr7FP7FeZ9yCvlERYbs-ug-OP2PPyjj4HZ2Sub8uB8zGYvbKEKkW81kSC53LDNfuaw9i--F4vmvLq1cXUXc_jslZv_5Z7SqukgEYOuqNGpp4xfs8dX07WUd1vT0iAaE5VIq90O0geMlEmlg72rg8NhlgjFy9q00mxYCCrNu07D0a54')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep77', 77, 'Bigg Boss 20 — Episode 77', '2026-11-21', 'https://biggboss20.live/video-player/_rdkESu5Fyc9J8ZK__etUvAakckbNJPD-zBN4aqBmWEoLoKKGkh6gYFJauHN5vHLXtsTYSaw1gy8kPtIfJQ-yJovHeNj72tgQR4hcSnzrjsQKS09pOCMaIQw8L8o0r958mcV0Pk1Bgz_SYyp6_ehRY9M_mE_hRhrrnYcig3CoXrLNFWLd8I')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep78', 78, 'Bigg Boss 20 — Episode 78', '2026-11-22', 'https://biggboss20.live/video-player/_mcaCGsgnGVFVlmhqmvElAWk1iBjUWxoh_aVZA0xrwBXZYtsMetFpBUpxvASPswawvYBg35Vc8ap26iN1dZhc0ZBVS40duJiPEHMMP3ucm8WZSe-b796GlCm4R4G4x380MNTrtPvpObQYzWp0WJPzvuvcmM_tYZjMNrv002IjLZ_S_R9In8')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep79', 79, 'Bigg Boss 20 — Episode 79', '2026-11-23', 'https://biggboss20.live/video-player/d9lICKKm5tvq0ESRzRBxa7UVvg76aoN80CDo_wF1-H71UBBWKdSL8tRqSRpXuHI8EKrJIXbwC7nz7xoDm7apnuXsvj2eVnW9zeQDBjxlNM8LmMdmGx-RyFdS4aHRat5LUcj3xsc_Q5QKjCP4GTtdLpERBtFxyz3sp-5I6qv_ZpxJWEDrEL0')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep80', 80, 'Bigg Boss 20 — Episode 80', '2026-11-24', 'https://biggboss20.live/video-player/YeMSXEWTEGnqjLdJWeGkZJkIDA5XCgHHX0YnTAFRgUE29mVzeagAfB-sPS2-qokQDQPxQI6f-DzsvAisfo78HfPUm1gFFLbacY7EaEeoSRH8e77qaxPeAf0PGoBQeyWwTdqS0lK7aidpb047rzQQxMa-HUDQg1zOMimfGLMKIw3zG97GhC4')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep81', 81, 'Bigg Boss 20 — Episode 81', '2026-11-25', 'https://biggboss20.live/video-player/G5vKdFrsj5vAdtpMS2LjAVWLYB1-uejQrFKlBTx80ncJ6LCWDFcox7iFSYxzE5-1p4fLVTMkRQbOk435TSmTQkS6g_ewAUQ9d8rZ6hnioWZOw8i0NCbxfK-jz80kCTQTgv-M-gqrjq4DrmrTlHTAtdHg7xTfXXaDC9ps02ldKRze5iUtArg')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep82', 82, 'Bigg Boss 20 — Episode 82', '2026-11-26', 'https://biggboss20.live/video-player/lKZ0-Jbe6ss_QLrR5ql-MxeqWPGWQhvITvmLmhKzSrVed8Id0oN_XrBGblXJGxePoTzu96r8es6nRjmcjVMe6QCPXcTQw-97jTcVM_Tv16lvMMaOia-aPAvLq92RHWnl3nwYdk8yn0i58puMuxcN7YrG-O66U1QBihrPjtU4mbVNoaxHeBM')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;


  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep83', 83, 'Bigg Boss 20 — Episode 83', '2026-11-27', 'https://biggboss20.live/video-player/WPol-y2pCUVZhvgDGcDFg09OK1D0bZUk3KyqwkDkYYtNXT4RQrX2-fjCD_gLzBWaGkNN1dQpfxsdDMwYKHynq14IkoVsB8xeRKVbbgOO5RQbMmKc2n_6DXcjhOqTNAPg-big2CPAk8Re3FakS-A_FnHL68gZEeOxwiE4YTCAzUL8KwndxEo')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep84', 84, 'Bigg Boss 20 — Episode 84', '2026-11-28', 'https://biggboss20.live/video-player/g4Qr0d74W4VdfJMQeBCDFu00uiP5s-gZ-jTqN_ed11e4W_DyzLcvfAVz_T4xL8B1yP4Ne-0CZMnqnQuTgREULwS4KL4I016_fM5Gca9Nkm4U6L9DaLEdTfUKE88lIR6pKOZLvVWOTEYIjON75K7Rd-ka1BqdwoGbY8bfasNVbtsG4V07mGw')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep85', 85, 'Bigg Boss 20 — Episode 85', '2026-11-29', 'https://biggboss20.live/video-player/uk8Iz5-Fi3bug1BHep0tKcOcHS7QPSoCJnFGuPXsV9TRwdKCuyfmS_8h5chs6Mel0cnBgev3napUlGcrAHZYeQYPhesK80ZDNupxw3z_skGZ9Ip-XzsEDFnhQwDr6gSx7nKd_b9TMxQRTnt-oKfiSpIFBhCjElygc022-LWobswz8LXQGR0')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep86', 86, 'Bigg Boss 20 — Episode 86', '2026-11-30', 'https://biggboss20.live/video-player/MkBWDD9Yug2h6zGT4hPUUWdcHCjl1OHz8eSnI39y1n--mcSLPTUTkQpdlOGPCOC1LLc1Nk6TWNWFDAm78qIz2kwU4dVwETHfyLWIJZAEF_3hfhLepKUnFLoDcEXlH9atfskBgb1X1twlzs7C37DvR8lxdvNESnTj3a2zEToJZP2ji22lUOw')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;


  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep87', 87, 'Bigg Boss 20 — Episode 87', '2026-12-01', 'https://biggboss20.live/video-player/x0FoGpbAjJydAugRGVK9P6vzQNuYOMZoJNbKTT03VryLG257ndWWMONlAuDFrrX2QXfYqyeL2K6FU4qD0lAIR5GlYSBQErSAt-JOaL8Kekma2OZt2SL6uCIEXTH9PkuVr-9VCtFxD7FGxvl9xnNedKmFzLwGPZOMyOun5MtddK3nEfcqPiY')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep88', 88, 'Bigg Boss 20 — Episode 88', '2026-12-02', 'https://biggboss20.live/video-player/HDouIeN9V-cfKNOYd5nAzW5hcSf2_mN-4v3M7Ty40aMWbX2UG_oZJ_9SV8WVY3vl_waEvRU-5QmErYJZDToI1z9n7pbpCvzL8XvpUiySpM6MFL7FzcStqvc5KWKJZu_ezGjKNeVcKAat8ZYkFDmBldTbBd1FXGZyhlxZ_TKLas344qZ0QSw')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep89', 89, 'Bigg Boss 20 — Episode 89', '2026-12-03', 'https://biggboss20.live/video-player/g2Yy6GHlW_nJBbx2SMkzKS9R2ydjyk2q_syLFSMfDT18f7lOymTu8YiMpFro51NWxNU4jZYsH40HL8EW2NR4KxASakLGrida3Yl-yIiFeb_weo-B1ahzZkMFPUekbct0ZWWKsqhGq8HWePlJzbA4rFaJUdHZWbH6ReNZohH089LNvBmHpJI')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep90', 90, 'Bigg Boss 20 — Episode 90', '2026-12-04', 'https://biggboss20.live/video-player/gHk2qWWv-TSH_QCdNv4IAKImUSHoL6BOQBkxKmQWQmmabkkKpWnVCkdyrrqyTGethk_tH264Uie-esBxXHj4RqcJ8Ydd_ADh-AwE2G0TZKOLybI2-nMepL5fD1a1tyhXWe8H8030R7nFzk_3m61CfZYGCmCArZ3hwsOwxi8fdMmnO1RtlFI')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;


  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep91', 91, 'Bigg Boss 20 — Episode 91', '2026-12-05', 'https://biggboss20.live/video-player/J2_HyG2QhPqjy6FjmhBkWT6zy_xbsR7x8BnhprOdzEPwrmjy55MiVVblFOG7j15-YntKyi_c_1a-JrfRgi862jCTXxcFhLRnoqGurSiTySW5LAAl-48md9ItFzVgc3DJomRm9hkMvHx_zsYwFvujZdWanhFp6QunjnHOve0Ipeakt7raJnI')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep92', 92, 'Bigg Boss 20 — Episode 92', '2026-12-06', 'https://biggboss20.live/video-player/q_P6mcfTFOE4WGmWsyNTj8PSMI0DMUTXMVZnCJOQ43824mwYM1G7vJIeU59-ARBfBtB6xTCbONHahmYsFy2FXIgLZ7NjhIseIH_fxWrQZeiqgiLCahy0GGRTtMY0b5KLfldrbr5SeNdGE3Aze_a9Ro5Rg8t5vo-z6Fqlm29-2yjliGC_dEA')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;


  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep93', 93, 'Bigg Boss 20 — Episode 93', '2026-12-07', 'https://biggboss20.live/video-player/hVxri3uzWherfg2W3ckiUkXm9H6l4L76OMim4gYbTQwGSB4nfA3A8Zn9DGPCMVEBGPC7_rCzuWBgcbG6UxaXYui6rvM63U-mAzBhHUFwdp2uqXTIBh0hSy8c7msOMT5e-zPUWvqpWjU_lQJck6e_keMzYGbzlbLFJWLdxIkJxRMIcfgNdR8')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep94', 94, 'Bigg Boss 20 — Episode 94', '2026-12-08', 'https://biggboss20.live/video-player/9PGrEGVYC-vYFWH4spcisMKdWCDhjZhZZi___9NsmaH05oLWOx28AumEoPz6iMqNR0-vgEaWhCmmD-bh4YmGZRY2jCQbdblo0puW5QtghZY_Y5_CCXbO5zb_YF43fYV6IZElzPKIjCRA21mH1HIdEtk-NJXmWjopPMvHpKEBBQmvIK2SNZk')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep96', 96, 'Bigg Boss 20 — Episode 96', '2026-12-10', 'https://biggboss20.live/video-player/8lk5qoOqZ_VKkYWWy2vMrmFyxRAyW8UdBnEi0kes0-z9cvUvXbRqX_p32Rr2aHqmK6XmoEsZZNatreUCHGr8LQ7wMT2DYbwUgDSrLHshnw5WX8AGNhWB_2AAVSH2RHnCeNukbvVAGIVqEEpG2i610J0e4T1d5Ai9hkb0T72yWVRUmEhMuKA')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep97', 97, 'Bigg Boss 20 — Episode 97', '2026-12-11', 'https://biggboss20.live/video-player/1WkjX9ujCCE_ltKEHFHPwquKyrPEJbiprqY7NLD6ld_fMZiDNzki9rDoHVtJFfAD-JGwz_M0eJH7Su0Rxt4lovTUh7q705Vfu7UIqz_a7eV-cLsojeUNR0-6qyFx6_z1CobPujA_GJ1mdPv05iID5n31PLriJ3DJWI9LOZla1gnMfaboTck')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep103', 103, 'Bigg Boss 20 — Episode 103', '2026-12-17', 'https://biggboss20.live/video-player/n9IWyhTLP_uFLQ5nsuIXdvRKqEWRox34KIoLCjmRhSa7rZ4seeM3aMtuZcD1FziSstmeb41XYCVd_qFzmuFBmi3Iw6C_elk8-w3B74j9IHIEVLYZQHMT5f29BhCl0kY9cMB4PxSi8lpGmAUA2x2UXz6P7WXDLa61loHGRiZB6GcYPaR3_ZE')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep102', 102, 'Bigg Boss 20 — Episode 102', '2026-12-16', 'https://biggboss20.live/video-player/wKpQA12LtRRAyslzwsnzfGmt9hUX06G3kD1SKkSYhI2HrAcYKKUKATx77WS3ArPkxih9w9FL9NZFDvXq0sGzV-lGYbqRzGWxMORZbZwlUDE03LZc9_8e4PfsVt1pKdsqcksFO-wjJAxWS7DnPiQlUblaleFM2Gq1UMHpfGrGsfLc5K13q24')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep101', 101, 'Bigg Boss 20 — Episode 101', '2026-12-15', 'https://biggboss20.live/video-player/zYqRAsIa0FsQ8sm0zdvmqw41jFsohlFzP6rnMvg6Vh-vyT8LZUj4mnsARPokCMQzlDtfjalYLpLoA6p147aJRvQO-nRaM5UDf9up6eGpwlU2393qQzFm6dNS2BGUMg1HurEfv_9dayZj-LBWrQnEBbXMOt0nOkk6Ab2mHmuaXU8OhQY-qeQ')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep100', 100, 'Bigg Boss 20 — Episode 100', '2026-12-14', 'https://biggboss20.live/video-player/mlmfao1rbTGHW4Itc3wKs1pODPNDd4EX2_KMwKqTB8HS0n5UG6cQYZpmcElyFVOwqkrnY2FCJ7NMOXXTxUt95Uv0HVedlRIewCWCFAXmvRHJd3kCBiDI1gZAi10IdQQAXI5tljwHjSeD0Dhp-ZlP2vfcmgNlkWKNCviF3XWgCC5PyJz4UQo')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep99', 99, 'Bigg Boss 20 — Episode 99', '2026-12-13', 'https://biggboss20.live/video-player/WeSYse8quna-nKukQrLnIflGPB14q3Qeutsc3bqLkeGN4FigE5U6gPMncQYf2MGateyB_5PH9epDgETnX_RrTL9pSliN0O3Q0XxQsRAPOWj06rmkgY5kJEDKHzgKOamnC-tmqyg9bpdValeRaIV6-x7q0VYa8JtqGmQ45ng_9OWpr19muxM')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep98', 98, 'Bigg Boss 20 — Episode 98', '2026-12-12', 'https://biggboss20.live/video-player/YAuSbVP5RsQmwRLIw4zWu-TUifV-1r8C1keEvpF8Veh2LZwWcE1LqOHceKbubo435aWS3Qqc5dyslAn5ErwTvboZsHEGBZoJfb-xDap0CbLZCY_7u9C8sLoFMu4oQ1lWVAQnFNCatuU_60T14AIjLQRq12GH15fnqIRp6R_UaFp_njExTGI')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep95', 95, 'Bigg Boss 20 — Episode 95', '2026-12-09', 'https://biggboss20.live/video-player/e4IDyin_qYJ0Nw-EE3hwqshv2AYCto9-JsHLxwjjypNtYhsfQ2CeP5i9jwEZc9jz2jAiJBU_40_MuuJ0IcdjKBNJXpPvvxFnmarP_RYBvj3M05cMvO-rTN61ythdwkxIwTEB7x8c8YfXz5E-b5rNYKg6z24K4GbCTwrH6ZJkGsJpR_ZR2Vo')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;





  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep72', 72, 'Bigg Boss 20 — Episode 72', '2026-11-16', 'https://biggboss20.live/video-player/MUVO6f0-praFwxCkSeJ40byZYmPBbLNBXdVTcuNDGFYli5au1dQgTet1Hnga3O-FKhl8kPAM_bbh0GCTU9ozggIhiLcsJ8OxuBJl6WoTPbEsGJzVoqlYv84CfAf5St-rIgdlKriAl4xicK8wBR6hHzLePylEVZmHWss3HvT0T8Onhp9nBUo')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep71', 71, 'Bigg Boss 20 — Episode 71', '2026-11-15', 'https://biggboss20.live/video-player/LBhRZsN7axjClfv2MRfPkNs2-Dv5jMEruUfMybtEhP9qxmraoen__txDgw17i7xLdkSaW_oNRhseKsBdG_3NKYP38SmY3h5ridPjIzln9VXaRu3prKguPAVAaGctm0zSVWSd0yDh9t4nd2GZ27tw5Ah7t6lH0i8mbkMvTwoaDDwXHh3iWqY')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep69', 69, 'Bigg Boss 20 — Episode 69', '2026-11-13', 'https://biggboss20.live/video-player/_ISLoZP-3soeHfgrBYTg1sy3qOcYfdv-m_CAhb7x4utKgA19E4V5sh-TNWpVL2IXCFkxtNj_jXr48RZUSCDe3bRV--F0pH_4cbUA8PcZJG1US_lMSkWVXrNbd2IdA1ZQX6E3Uh2SgZQidRJVg_UCsiaNzCYeduZAT8YlBOG6cGiHdo5EdX0')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep56', 56, 'Bigg Boss 20 — Episode 56', '2026-10-31', 'https://biggboss20.live/video-player/FIxrCYER2BzmYqCUIrm8wfKPYh4QPqTUhz9t3xAN7LsW_YXx8TJaCZqHYaEHi3LmLIUDSqV5NY7fBvtbJpa3U6_ih9tITYS_noR1MPzOazwn3Fn1KVqbzD0_ix5FNAu7bnm1QRNh1DH9UtXF4oVq87H76iHogqb0mwQ7qU6n83SOo2_N9RM')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep55', 55, 'Bigg Boss 20 — Episode 55', '2026-10-30', 'https://biggboss20.live/video-player/vJUi_ecVX096TS23d6BgxBcO8BBdjql3Y8Dm7J9QHt1CDgWcqC0rfJXbC9_o06oApOA_GtgV5KVH6o0RvGcXErmspHJiJfIDb5xIPTkeGNUGhHNrC1MmHFHYj2Uerm5x7LolnvI95WTBMncfWyd-e0wefeBrJISfZ11IOl4YHBhXQc8x3sU')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep54', 54, 'Bigg Boss 20 — Episode 54', '2026-10-29', 'https://biggboss20.live/video-player/n8JYlC4EjV_NAqFbBBcKkWGXmS7mE47WHH8ab_qoJ2PoX8I9k8WoNzqiSz5k06yuJULYLpWMkeQJ9HJVnl6eU_TA9mpa0Z0ae6-62vPq57cnI62aQLWli9LZO8NBmUR0FNBhhgNjAOz5Fql8kH5NzORuFBD112wcmOzTv6ZGId2YikxiZsw')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep53', 53, 'Bigg Boss 20 — Episode 53', '2026-10-28', 'https://biggboss20.live/video-player/MsbAviOxcFtV7c8e21x7gmREUC3a6sS1a4g-sdp36zFOq1Ez_PjJWwlVsuwDZEGmRQr57DAC5MiVSvG77Yt9n6faTnmhZUT_4uUJh5fi5ViOquQ3crvKEPjYsyeHe7eCN3CTCQ1w-5V87lL4LVi7QEBIKl4z8emKd1SCLvQoPOdB26BQAfc')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep52', 52, 'Bigg Boss 20 — Episode 52', '2026-10-27', 'https://biggboss20.live/video-player/yoheML4H7cVdUIfgpiVA646id-kOlngm3-95uaraNG7Jf2xx0_yCSCP_0R3KHoKkH24JxTAJUvrsMsRuk_K9y8QHodLu_xlUFtQq44zqB63N-h_S6vXj6QtQxoORrBfBEP5NFvoAusy-NAIjOD5VCYtnULVR5_ysoV_QRr8mPHYCcbAY9WI')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep48', 48, 'Bigg Boss 20 — Episode 48', '2026-10-23', 'https://biggboss20.live/video-player/g45wHFY7MmE7krDXj3u8t3nF0EZpCkkeYCF_yqG0-7j88ZgPmL5zfBgXoMZxErC4aTZ_Th3-FiUXkOkFqs2ZoXMo0jhE0R8WE1eRAasUVw9ROVWdkQVGZ7Wbwve9TsNfDlQKchuT13KUK2uy_q2JEFOwP-QcUGUkG8xqd4D1PRKU1AyaUAU')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep47', 47, 'Bigg Boss 20 — Episode 47', '2026-10-22', 'https://biggboss20.live/video-player/ZF7iJtpvVC45es_oU-4z3rHkBr6PT0sgpL16MZpY_2PfMfv__m84SsfrExs72OnxkFCrIy-6Hn1A9dersn5kRix9PW8qQgIGcGv5E8tpvW9AL7t0946PLQoGOJsE96PPGhw1Yq1zB7V0arLspW3njIXIckKWdlHOCfrGmkXStkwT6NixRe0')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep51', 51, 'Bigg Boss 20 — Episode 51', '2026-10-26', 'https://biggboss20.live/video-player/Ww_1D5Q8MuFIIbKiJDpSwsO6W198_1YamgY4iJwokbUuoC9CypckzuBz48lYAvAuqhNniTDi-7Z0HNIUwF1u0HpeNfhvjxvEXAQ9a-cq_5M4OIry6j_lFkM7qqD1ibuXHI-80K4NDh97eAY-YwZx-V0HljRdssk-JYK2oyp8kk2Q6gAeFwQ')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep50', 50, 'Bigg Boss 20 — Episode 50', '2026-10-25', 'https://biggboss20.live/video-player/xYQbaYDHCeWUzEQAX8ZTKjXahvt8GIREDzoUe5lOXAUuwsmkMdqY1n4CF9nGviCdNgw0VkPU7JHWwhp_X7I-ZnOH95K8z3aVLoG8aHcEyXFrvhcnhaWlUHDpc5k2Aay_ENxARjZQfrmU4_TjF__FbZFDnOuAljfOIl9Cd754t3c-TjDBw_A')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep49', 49, 'Bigg Boss 20 — Episode 49', '2026-10-24', 'https://biggboss20.live/video-player/hpmsksZmJt1qEpVJq_SO4vIXFDwTVtHLv45VHrkDOBiRUPiKnT8s2EcAesN25BWn8q6__i9hlgXYDEq-X1jSXQV2riHp1czumsmPh8sJJCYq-N3yzcqVQXRbpNseLlYGJ_1e0WBPpWosmmPohYQ3ODpq6lnAsKQfB5Bh1De8R7d6t5Lapl8')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep46', 46, 'Bigg Boss 20 — Episode 46', '2026-10-21', 'https://biggboss20.live/video-player/Jaz2X452Bl12H1sPkqqC-YrukgnpSgcVUIhBcFGkN2iYnxs8MdR65stIozx0MY9E59acYtFAS5RwzCA6n8E5xg6U5xJsWjQI_GxzyTkXrbHJwkp1Snhcrg7XHe3a_X5coi2ZGOW8cS04n40tdVynsvwxCWfOtQGTd7Myp668tGVXdSiA1u0')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep45', 45, 'Bigg Boss 20 — Episode 45', '2026-10-20', 'https://biggboss20.live/video-player/iQwxviPtmlc9HKiNGgtXRrWJl-cwGz0t7KxxW6ZGWgMeIF2_Myhye8RjSTB5Qw2CP9i1I8paGWNRjMhxG4kXe0fu_NzfoO3eg0uK6dd-iNJiUCCF2gWya6_Jt6Z1ufeyUXG4DbChELr4xUmLhvB0w8BwIm2jbxFhlyVaaMavxSVEboafYfk')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;

  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep44', 44, 'Bigg Boss 20 — Episode 44', '2026-10-19', 'https://biggboss20.live/video-player/Cx7JwXqUBUBgfGscOQd6gTIvhp8oN7EYBtxEk-BcZNBSWR_AK2-utvm8hhjbjQ2JmmouY7DW5Qsk3TbBGdHulUhu1LGCX5b2QmegEWOnXcRvvqmSAy80CDgBqUODvWXLUKuquUevhLNMKFkoKQ9-zEPF_f9MH2CiJGbux-epJVFBlERMA4A')
    ON CONFLICT (id) DO UPDATE SET player_url = EXCLUDED.player_url, title = EXCLUDED.title, date = EXCLUDED.date`;


  await sql`DELETE FROM episodes WHERE episode_no = 43`;
  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep43', 43, 'Bigg Boss 20 — Episode 43', '2026-10-18', 'https://biggboss20.live/video-player/VVuVMlhlOAEmCH9lt8Hsi023bUY3BFJTyXvFAJDfboSRHbvglpGSxMoqIcLV1ptPLKijdghab_WRLvCWwnFq_oGahLD_vtalKoV3HwmojnAcPJgEdHkRJeD4iUDeW7EUxIiASIn7agFU1mZmGi9Lr94gx9ensyKYckcgggEJyOby1oht7jQ')
    ON CONFLICT (id) DO UPDATE SET
      player_url = EXCLUDED.player_url,
      title = EXCLUDED.title,
      date = EXCLUDED.date`;

  await sql`DELETE FROM episodes WHERE episode_no = 42`;
  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep42', 42, 'Bigg Boss 20 — Episode 42', '2026-10-17', 'https://biggboss20.live/video-player/bt0unOGnL_hdoroP6gyHb3gGJAOQXUsuTRPy2_qBNMxEiaOjET7-9FWKA8rq-jFWhbGN_M5jpT49VKJ2J7BLsSt38_lBp8nUQTRLjc1z2HdWEtJrvtzKAVdEktSPfmsrSfvfvebvQsLGPr0bMDsQKL1CLbb2gbLrc2ebdM9ivGuFe_J6zSQ')
    ON CONFLICT (id) DO UPDATE SET
      player_url = EXCLUDED.player_url,
      title = EXCLUDED.title,
      date = EXCLUDED.date`;

  await sql`DELETE FROM episodes WHERE episode_no = 41`;
  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep41', 41, 'Bigg Boss 20 — Episode 41', '2026-10-16', 'https://biggboss20.live/video-player/35tIxjZ9n-_U5vgz6yxU9s02j_tGVpwPTI6B4ccXqIV4nFkplPHiR-OGL8hLqZTHN36RbKcgtoJ5wySdN-g8qwrX0Av6QG51KTyaeG5dsJZt9xqJUMrWvy6bXmFq_iHo-ugVdl4UU8iyV4cAlAi1bnpYQmcvNbOnCSRxjU1aNJDX1S5zJX8')
    ON CONFLICT (id) DO UPDATE SET
      player_url = EXCLUDED.player_url,
      title = EXCLUDED.title,
      date = EXCLUDED.date`;

  await sql`DELETE FROM episodes WHERE episode_no = 40`;
  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep40', 40, 'Bigg Boss 20 — Episode 40', '2026-10-15', 'https://biggboss20.live/video-player/UFCu16Lgpj8h4xP-VtrVSr1YQ-V_1wm71YbNUONfBmqRIVOk17twlFmuLxKZn7ZbTVW4EcJADCM54xUkwE9QZ9fD-zAmOKZqEWf6egS14PFS2JuNy2FRTIdM-UDV_sEypvmQUgdZoC9gBb-8WL5jtK52HTNSFRxlAGpG7jAoLYukpqAdjPc')
    ON CONFLICT (id) DO UPDATE SET
      player_url = EXCLUDED.player_url,
      title = EXCLUDED.title,
      date = EXCLUDED.date`;

  for (const [episodeNo, sourceUrl] of Object.entries(SOURCE_URL_MIGRATIONS)) {
    await sql`UPDATE episodes
      SET player_url = ${sourceUrl}
      WHERE episode_no = ${Number(episodeNo)}
        AND player_url NOT LIKE 'https://articleweb.xyz/%'`;
  }

  await sql`DELETE FROM episodes WHERE episode_no = 39`;
  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep39', 39, 'Bigg Boss 20 — Episode 39', '2026-10-14', 'https://biggboss20.live/video-player/Kqx9IdhTKBmX515Fqn2BMdAUtdcS4vj0EIWr3CIDmcw-LZbXDEJZ5UFuZu7zj9kjn0bqqu-iCKYhmAJMFbET4T3Qe-zoTAEz5Vfe1-FtZ6YdxEL_ChNgnDfxgHq_GxvP76sIjlNeib5agFB5pzRkNSMSMyciW3JaNwXy-dQq4-xOSoEUWjo')
    ON CONFLICT (id) DO UPDATE SET
      player_url = EXCLUDED.player_url,
      title = EXCLUDED.title,
      date = EXCLUDED.date`;

  await sql`DELETE FROM episodes WHERE episode_no = 38`;
  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep38', 38, 'Bigg Boss 20 — Episode 38', '2026-10-13', 'https://biggboss20.live/video-player/VJ18YobVTvx6Xp7arvkkjb1LeiPziDI7vZY2ZcenwHvjYGB6tizkq4J7Pe5S_UsPS3uKqbsbRTx1iudixVQ7hiC6H-fn7xxSBiAJl-P-PxS_b1EMs5X1yudp0R9o30S-gVreOMdYhv8MfLEa7m2hk4gZvgA8-e6Dpm78FgDAETCuEgbBvbw')
    ON CONFLICT (id) DO UPDATE SET
      player_url = EXCLUDED.player_url,
      title = EXCLUDED.title,
      date = EXCLUDED.date`;

  await sql`DELETE FROM episodes WHERE episode_no = 37`;
  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep37', 37, 'Bigg Boss 20 — Episode 37', '2026-10-12', 'https://biggboss20.live/video-player/8xGQCf6-O9bg0E_bCcT0mrkuf5vHVu_4C6hzLF5gEKluz96uZcuTNu4-tn4q29FC9c0cH6PgoihvhB1jwdUrWj2MnniJjJNg7_TT-JX_Uq8xmbNJSGd4zW5pMOah4CRhMeAXnQHaer1PyE9lb8K1FrwcrAZU5VtF72X0rPIPImn0FB3VgvM')
    ON CONFLICT (id) DO UPDATE SET
      player_url = EXCLUDED.player_url,
      title = EXCLUDED.title,
      date = EXCLUDED.date`;

  await sql`DELETE FROM episodes WHERE episode_no = 36`;
  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep36', 36, 'Bigg Boss 20 — Episode 36', '2026-10-11', 'https://biggboss20.live/video-player/y6oev8-gwLQ2mNvkSJUY5nyK8ZN5W_HNgv_MYLKFjjtk5bZ5U_F3sywK_e4RKjaO_4raW6D32yOkhgWox1vZu0cvG2252j5kOLnqadu0B0B7ksicX2mkWU2bms5YUpKxES6Q79YZh1L6KhgcA8EA65LdHMPZT4yjkYp1HaUsH_QIJJ88LVU')
    ON CONFLICT (id) DO UPDATE SET
      player_url = EXCLUDED.player_url,
      title = EXCLUDED.title,
      date = EXCLUDED.date`;

  await sql`DELETE FROM episodes WHERE episode_no = 35`;
  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep35', 35, 'Bigg Boss 20 — Episode 35', '2026-10-10', 'https://biggboss20.live/video-player/N6MGtnn213YXuiyMEAfUbX_MzsP6TbM5ffwcE-zJaKB-3taP5G_JopdWMVK7By9evGQUPCFOSLiOJ_3lvcCDe0E3OlcCgba8a8qmfZv7jQgAaaUay1mT3bxDfQNHLVEi2WTMUTCncpsuq_YZ_zDA1UI112TohtRuuZ8kNFcLOkkoK2JatOI')
    ON CONFLICT (id) DO UPDATE SET
      player_url = EXCLUDED.player_url,
      title = EXCLUDED.title,
      date = EXCLUDED.date`;

  await sql`DELETE FROM episodes WHERE episode_no = 34`;
  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep34', 34, 'Bigg Boss 20 — Episode 34', '2026-10-09', 'https://articleweb.xyz/vid/gofile.php?id=OqcxbMRgquqg3w')
    ON CONFLICT (id) DO UPDATE SET
      player_url = EXCLUDED.player_url,
      title = EXCLUDED.title,
      date = EXCLUDED.date`;

  await sql`DELETE FROM episodes WHERE episode_no = 33`;
  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep33', 33, 'Bigg Boss 20 — Episode 33', '2026-10-08', 'https://articleweb.xyz/vid/gofile.php?id=Ni4VUaMQbP97ww')
    ON CONFLICT (id) DO UPDATE SET
      player_url = EXCLUDED.player_url,
      title = EXCLUDED.title,
      date = EXCLUDED.date`;

  await sql`DELETE FROM episodes WHERE episode_no = 32`;
  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep32', 32, 'Bigg Boss 20 — Episode 32', '2026-10-07', 'https://articleweb.xyz/vid/gofile.php?id=vorh1TQ1qAvmEg')
    ON CONFLICT (id) DO UPDATE SET
      player_url = EXCLUDED.player_url,
      title = EXCLUDED.title,
      date = EXCLUDED.date`;

  await sql`DELETE FROM episodes WHERE episode_no = 31`;
  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep31', 31, 'Bigg Boss 20 — Episode 31', '2026-10-06', 'https://articleweb.xyz/vid/gofile.php?id=awIT7U3qcY13_w')
    ON CONFLICT (id) DO UPDATE SET
      player_url = EXCLUDED.player_url,
      title = EXCLUDED.title,
      date = EXCLUDED.date`;

  await sql`DELETE FROM episodes WHERE episode_no = 30`;
  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep30', 30, 'Bigg Boss 20 — Episode 30', '2026-10-05', 'https://articleweb.xyz/vid/gofile.php?id=FPpOkRJdo1sToA')
    ON CONFLICT (id) DO UPDATE SET
      player_url = EXCLUDED.player_url,
      title = EXCLUDED.title,
      date = EXCLUDED.date`;

  await sql`DELETE FROM episodes WHERE episode_no = 29`;
  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep29', 29, 'Bigg Boss 20 — Episode 29', '2026-10-04', 'https://articleweb.xyz/vid/gofile.php?id=iAXzDcKk-GkA0A')
    ON CONFLICT (id) DO UPDATE SET
      player_url = EXCLUDED.player_url,
      title = EXCLUDED.title,
      date = EXCLUDED.date`;

  await sql`DELETE FROM episodes WHERE episode_no = 28`;
  await sql`INSERT INTO episodes (id, episode_no, title, date, player_url)
    VALUES ('bb20-ep28', 28, 'Bigg Boss 20 — Episode 28', '2026-10-03', 'https://articleweb.xyz/vid/gofile.php?id=bCQt4ecbb1FBcw')
    ON CONFLICT (id) DO UPDATE SET
      player_url = EXCLUDED.player_url,
      title = EXCLUDED.title,
      date = EXCLUDED.date`;

  const rows=await sql`SELECT id, episode_no, title, date, player_url
    FROM episodes ORDER BY episode_no DESC`;

  if(!rows.length){
    const seed=fileEpisodes();
    for(const ep of seed){
      await sql`INSERT INTO episodes (id,episode_no,title,date,player_url)
        VALUES (${ep.id},${ep.episodeNo},${ep.title},${ep.date},${ep.playerUrl})
        ON CONFLICT (id) DO NOTHING`;
    }
    return seed.sort((a,b)=>b.episodeNo-a.episodeNo);
  }

  const episodes = rows.map((r:any)=>({
    id:String(r.id),
    episodeNo:Number(r.episode_no),
    title:String(r.title),
    date:String(r.date),
    playerUrl:String(r.player_url)
  }));

  if (!episodes.some((ep) => ep.episodeNo === 29)) {
    episodes.push({
      id: "bb20-ep29",
      episodeNo: 29,
      title: "Bigg Boss 20 — Episode 29",
      date: "2026-10-04",
      playerUrl: "https://articleweb.xyz/vid/gofile.php?id=iAXzDcKk-GkA0A"
    });
  }

  if (!episodes.some((ep) => ep.episodeNo === 28)) {
    episodes.push({
      id: "bb20-ep28",
      episodeNo: 28,
      title: "Bigg Boss 20 — Episode 28",
      date: "2026-10-03",
      playerUrl: "https://articleweb.xyz/vid/gofile.php?id=bCQt4ecbb1FBcw"
    });
  }

  return episodes.sort((a,b)=>b.episodeNo-a.episodeNo);
}

export async function saveEpisodes(episodes:Episode[]):Promise<void>{
  const sql=db();

  if(!sql){
    fs.writeFileSync(filePath,JSON.stringify(episodes,null,2),"utf8");
    return;
  }

  await ensureTable(sql);
  await sql`DELETE FROM episodes`;

  for(const ep of episodes){
    await sql`INSERT INTO episodes (id,episode_no,title,date,player_url)
      VALUES (${ep.id},${ep.episodeNo},${ep.title},${ep.date},${ep.playerUrl})`;
  }
}
