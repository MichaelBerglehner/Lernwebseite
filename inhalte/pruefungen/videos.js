/* Lösungsvideos zu den echten Prüfungen in Mathematik (Seite pruefungen.html)

   Die Videos liegen bei YouTube und gehören den Kanälen, die unten bei KANAELE stehen.
   Sie werden erst geladen, wenn jemand auf „Video abspielen“ tippt.

   Neuer Jahrgang: bei m1 und bei m2 oben eine Zeile einfügen, zum Beispiel  2027: { H: {}, N: {} },
   H ist der Haupttermin, N der Nachtermin. Reiter und Links zum ISB erscheinen dann von selbst.

   Neues Video: Adresse bei YouTube ansehen, zum Beispiel https://www.youtube.com/watch?v=jcCxAfc01i0
   Die elf Zeichen hinter v= sind die Kennung. Davor kommt das Kürzel des Kanals, dahinter die Länge:
      "o:jcCxAfc01i0 9:55"
   Beginnt die Aufgabe erst mitten im Video, steht die Stelle hinter dem @:
      "w:YwkXHgFFLbI@3:37 4:53"
   Gibt es mehrere Erklärungen zur gleichen Aufgabe, stehen sie mit Komma in der Liste. Die erste wird zuerst
   gezeigt. Bei einzeln stehen kurze Videos zu Teilaufgaben: Nummer, Leerzeichen, Kennung (ohne Kürzel: Kanal
   MAP-Hack). Fehlt ein Teil, zeigt die Seite dafür den Lösungsweg zum Lesen an (SERLO, ganz unten).

   Sind alle Videos noch da? Seite videos-pruefen.html öffnen und auf den Knopf klicken. */

// true: Das Video läuft hier auf der Seite. false: Es gibt nur Links, die YouTube in einem neuen Tab öffnen.
const VIDEO_AUF_DER_SEITE = true;

// Kürzel der Kanäle
const KANAELE = {
  o: "ObachtMathe",
  w: "Mathe 4 Future",
  x: "maxMath.Bayern",
  k: "MatheKunst",
  d: "Dietmar Dengler",
  p: "MaPhyMa",
  t: "MATIK",
  h: "MAP-Hack",
};

const VIDEOS = {
  /* ---------- Mathematik I ---------- */
  m1: {
    2026: { H: {}, N: {} },
    2025: {
      H: {
        A: ["o:wbJy3OYeICk 10:04"],
        B1: ["o:-TKmBhXS4sQ 3:47"],
        B2: ["o:1-t4B4N-rbs 5:23"],
        B3: ["o:8iBoNYwhqKo 14:12"],
        B4: ["o:6SvkbmKg_7g 12:09", "p:6qfIyw62E-E 31:15"],
        einzeln: "A2 p:hGdNTFEMgEY",
      },
      N: {
        B2: ["p:XD4oteEiWZw 18:39"],
        B3: ["d:9mGpifqwQng 14:29"],
        B4: ["d:eF3jM6dYoyI 18:05", "p:s8tfnzNRY2A 35:23"],
      },
    },
    2024: {
      H: {
        A: ["o:kM_cA0MkDSo 7:42", "w:AKdRL8DO_eY 7:41"],
        B1: ["o:Q2qXakihRSQ 5:03", "w:6yK2bxoLBTI 4:06"],
        B2: ["o:4Q_A9narYOU 4:29", "w:6yK2bxoLBTI@4:06 3:19", "p:IcrwvS-uFN8 18:21"],
        B3: ["o:CDVFDcljNuU 11:34", "w:D3F0zNEtjUc 14:18", "d:hxqlQQrad8s 13:01"],
        B4: ["o:SGSCGwfzwtA 12:01", "w:m-oPuxV6Ca4 13:31", "p:igMfvVgON_M 32:28"],
      },
      N: { B3: ["d:Jp9Gzs-kNyc 15:42"], B4: ["w:Sh22w9rvqsM 14:31", "p:jE-c2XlOfuM 32:26"] },
    },
    2023: {
      H: {
        A: ["o:DtnmjxW1MQk 6:35", "w:FvKk6WaRuM0 7:04", "p:PXf8bfbaikI 15:08"],
        B1: ["o:lJeOo86vatk 4:13", "w:9JAsEzqDE8w 5:02", "k:k7pAhlRWkbk 8:57"],
        B2: ["o:DzwbXwgRgiM 3:19", "w:9JAsEzqDE8w@5:02 4:07", "k:TGbLOrB4chI 9:35"],
        B3: ["o:FCQGWeOsAEE 11:44", "w:qtsH2_R1vv8 11:59", "k:rLFPdtOoW_s 17:17"],
        B4: ["o:bUtBF4xYNXo 12:41", "w:P6jBrGN6b70 16:15", "k:MFpN2gRzhVo 20:33"],
        einzeln: "A1 k:eDixQqq813g A2 k:Zv4CZ_5uITk A3 k:H4VT5vaooEQ A4 k:7CdBGhVBF7U",
      },
      N: {
        A: ["p:APPXA42ADSc 21:25"],
        B2: ["p:1LmmhuPYVvE 16:33"],
        B3: ["p:PSMUN0dTMh0 35:41"],
        einzeln: "A1 k:ovfJU-YMFKA A2 k:NU8F-KwFF_w A3 k:tBVtfEfAlYQ",
      },
    },
    2022: {
      H: {
        A1: ["o:rDxU_0a_-u0 4:34", "k:M0PY6sWFQ9E 6:10"],
        A2: ["o:6UYLnRF2EBg 7:08", "k:Uyp4ywHkk9A 15:59"],
        A3: ["o:-u5ZLPRCEiE 5:08", "k:PSactDSng4Q 8:13"],
        B1: ["o:ZhiuqExwt2o 15:21", "k:7rkjlrS8amg 28:27", "d:CukZmZ0y40Y 14:06"],
        B2: ["o:c9ugSvvavME 12:05", "k:jwHRW3BotnQ 27:16"],
      },
      N: {
        A1: ["k:GIW9_SfBPMc 8:40"],
        A2: ["k:VS6V1gl2imU 15:55"],
        A3: ["k:3GaAn7_cI1w 11:09"],
        B1: ["k:6VOYZ0U3UIA 34:30", "d:2lM2dRXshac 16:18"],
        B2: ["k:9otd_Jw-85Y 25:49"],
      },
    },
    2021: {
      H: {
        A1: ["o:ulMDE1omn5s 3:49", "w:Tvt7unHPMHs 3:28", "k:jjGSMCSU2-M 6:46"],
        A2: ["o:73Mzj24-xqQ 8:02", "w:Tvt7unHPMHs@3:28 7:25", "k:1FxP7seEs08 19:27"],
        A3: ["o:B7_trX83Y4c 5:43", "w:Tvt7unHPMHs@10:53 3:29", "k:Ss38gbFVLSo 10:13"],
        B1: ["o:Gmeh-EKaem0 15:16", "w:scwhCMWYvdQ 14:24"],
        B2: ["o:HSItE3jYWk8 14:09", "w:cspjYcbM6r8 13:44"],
      },
      N: { B2: ["p:ZykW6YF95-E 34:43"] },
    },
    2020: {
      H: {
        A1: ["o:PrLppQKyU90 5:59", "k:I6Or9vAi4k4 9:13", "t:GyyFhK87ewc 6:55"],
        A2: ["o:YAs1Qqdb7-g 10:35", "k:aSlx0UVbxgI 20:36", "t:Rv46wZXi-oI 13:39"],
        A3: ["o:yC2a7XEGLjo 8:44", "k:qfWSC_fkaOs 11:21", "t:WtPyIRcJj5U 11:47"],
        B1: ["o:Ps1vUGJRnZg 19:10", "w:UIyRk4Wk-Zo 16:49", "k:wt-P1Yn-arE 29:56"],
        B2: ["o:WRv2tvaxx2w 18:21", "w:Z4oCl3Q9ovk 13:38", "k:L0I_o0Zs9ms 28:19"],
      },
      N: {
        A1: ["t:FP1GUDCnZXk 4:15"],
        A2: ["t:hgh7KcKBhqs 14:52"],
        A3: ["t:HoT3UrdnpkY 5:19"],
        B2: ["k:KtNXb8qtFiQ 29:51"],
      },
    },
  },

  /* ---------- Mathematik II / III ---------- */
  m2: {
    2026: {
      H: {
        A: ["x:R8sKgzty-hU 24:27"],
        B1: ["x:bCTrf6V-QGM 8:06"],
        B2: ["x:g1_p_fRfKFY 10:33"],
        B3: ["x:NyRBJUOtZDU 29:58"],
        B4: ["x:dEBTA1WGEiM 32:02", "t:HzgfyluASP8 28:14"],
        einzeln:
          "A1 YadALtkfFoo A2.1 OAUMZ4osNao A2.2 oufdd9hUx-M A3 p4cp-1ncgR0 A4 JcMLk-BPyho B1.1 s7WT8O8vuUY B1.2 wnz17IKn7vs B2.1 Rw2U-gGIs84 B2.2 U1EWzXu4swQ B3.1 xL6P-b3gw_0 B3.2 mXoklvb5iXA B3.3 -4e28CmUUqA B3.4 Ju82Z0jjAj4 B3.5 xI8aro40v4Q B4.1 q8LGQAkPqas B4.2 lpwUTp_OoTc B4.3 NiYK07N__iE B4.4 cbm7QYFXCxE B4.5 Z8Dv4v-f9sw B4.6 23G5krgM-YY",
      },
      N: {
        A: ["x:-iQu_Ee43SY 18:05"],
        B1: ["x:0a8EI2Osob8 13:26"],
        B2: ["x:RHb1CHcJzKs 11:57"],
        B3: ["x:bMP0038wgSY 28:20"],
        B4: ["x:zUwNBkYpQoo 29:02"],
        einzeln:
          "A1.1 i3nC9HrieDw A1.2 pO5VcccNThw A2.1 zGvvUpNIuGc A2.2 veCfnifmypE A3 U-UTeiD6mfI B1.1 ueS_Bdon9wk B1.2 Jfs8LuMlIcs B1.3 U_84DQJtaMQ B2.1 nYMVVrkfaRY B2.2 WCOQ8PJx5-s B3.1 tSadlFQMV28 B3.2 1kVEhD9z_k0 B3.3 gj-hn9NasMo B3.4 TdTBlGijLvs B3.5 cWqmEFAJL_I",
      },
    },
    2025: {
      H: {
        A: ["o:jcCxAfc01i0 9:55", "w:6qO-80RvhA0 11:51", "x:sEYodYXvzJo 21:10"],
        B1: ["o:hKvx38JIqLI 3:51", "w:YwkXHgFFLbI 3:37", "x:_co5MtQ6FVE 7:16"],
        B2: ["o:CIH-SMZ1lew 4:17", "w:YwkXHgFFLbI@3:37 4:53", "x:ejGwROQCJUA 7:22"],
        B3: ["o:e48P32N_ZcA 10:57", "w:uIHVmUtdLno 13:42", "x:ZD1v_JHoaRo 26:49"],
        B4: ["o:H0bseC7jD5g 12:24", "w:7OTYGZgGWl4 14:18", "x:7EruYnjrSbs 34:36"],
        einzeln:
          "A1.1 zqRBIBA1Jrg A1.2 AW9BzmtzlA4 A2.1 HvVpQDxRpvY A2.2 3Bl-WLnbEyM A2.3 D_k9UtFOpoQ A3 FwxftFaKKf0 A4 VMaD504WpVI B1.1 I50gOMzjiEQ B1.2 fnmS84OfjSQ B1.3 ysZDAGKBPyk B2.1 GCLX06HhTDE B2.2 BEzbcmWI3BI B2.3 EjhSC15psjQ B2.4 P1H6qp10ynM B3.1 PUHQuIyzw3s B3.2 uYGujaHxaOI B3.3 KWN14geNPg0 B3.4 qFFSFDw8o3Y B3.5 Em-OSs9Byic B3.6 J5ymdB6BZCY B4.1 RkH0h8klaI0 B4.2 gC3pN4rFUhE B4.3 iLIoQw4AWTI B4.4 BL11cD2IzDI B4.5 EdPDQWpD5HU",
      },
      N: {
        A: ["w:V0rwxKzVGA4 9:32", "x:MpzEl6OsbKw 18:46"],
        B1: ["w:ADcYmsNCzjk 6:36", "x:e9jOGwQbcOo 10:17"],
        B2: ["w:ADcYmsNCzjk@6:36 4:59", "x:swbaGQbJHws 5:21"],
        B3: ["x:ZPOEESQ2djg 33:56"],
        B4: ["x:zkWg3_38Fvk 27:15"],
        einzeln:
          "A1.1 Dr7xSqWchBU A1.2 CI3h8mt0IiQ A2.1 EqV4qEFRsSY A2.2 VhwjZB3pdrM A3.1 h0Og8SZdyt4 A3.2 INVMrr4vUOQ A3.3 LK9T4mqirD0 B1.1 EHVSXNNO6VE B1.2 05Gzad3mUmI B1.3 3E2737yM84k B2.1 -81YU07gSto B2.2 _GCsIdu4hK0 B2.3 m-YCpQvyagU B3.1 Fa7cPROuCL4 B3.2 FKGTo4Lde6I B3.3 hFXl1SItkUA B3.4 aeDzgvMTDxM B3.5 hKjPvo5lyRo B3.6 1UaY2BQ84D0 B4.1 n9D6mEvS9_A B4.2 V78fgqCy9Ac B4.3 AlKnJoI_kVM B4.4 -hvjj1ZfyRk B4.5 GxlGbWLGnjA B4.6 ZhR0v-xW_nc",
      },
    },
    2024: {
      H: {
        A: ["o:2NqvtphVX0w 7:10", "w:3btwTJEHDCk 9:21", "x:Ix3aGp4HGus 20:09"],
        B1: ["o:-wVKEulSBX0 3:23", "w:zRwYEPTsDFw 3:31", "x:kXIk59Gv47s 6:34"],
        B2: ["o:k-QxnVacX00 4:58", "w:zRwYEPTsDFw@3:31 5:13", "x:A49pkaZSS48 9:40"],
        B3: ["o:42DbLKKP15Y 12:54", "w:P8Nv4EN1lAE 16:23", "x:61sUYLgfKGY 24:44"],
        B4: ["o:q6gjXEG9olk 11:14", "w:xcSOMCwKKgI 13:05", "x:23KmAygygFg 28:36"],
        einzeln:
          "A1.1 ZDGOhh8VDqI A1.2 nAPj-RFANEE A2.1 ocClrvaFS38 A2.2 JiZGeHZicHo A3 nRxJ1uPAc-s A4 4-8jFxuue9M B1.1 IkUeNxsSJNE B1.2 gSDg4M4RASA B1.3 Jx0BdiyuKBg B2.1 Sgw-4wodJFw B2.2 16f4VlP23MU B3.1 Fa6BUbwGWxw B3.2 rv2D455vzek B3.3 mPC2vyeM8Cg B3.4 oq-pTKV24MM B3.5 khjJrOGM0Ek B3.6 zqiS2lohQNA B4.1 5_pLNgHk4lI B4.2 HJ42ZWyPpuc B4.3 usEwSAMdchs B4.4 HXCfY36czpc",
      },
      N: {
        A: ["w:djOaBb5SrKk 10:51", "x:Hbi7ShMp_3Q 20:35"],
        B1: ["w:BC2eK8ff4UA 6:13", "x:cgB1zAQHdZE 7:43"],
        B2: ["w:BC2eK8ff4UA@6:13 3:52", "x:UPxpsa-jecI 5:47"],
        B3: ["w:DAF08wdUaQo 14:56", "x:5e-74GuvQeE 19:46"],
        B4: ["w:6X8lsbEosQ8 18:04", "x:uiqJrPTRPf8 33:13"],
        einzeln:
          "A1.1 PzC1sxZ_4ek A1.2 KqMNDnAOUcI A2 d:G5rbjESRkko A3 _Eg52cs_lJw A4 N3kFWkiy9Bg A5 Ik50f-g_CSg B1.1 mdXNBbkB0KQ B1.2 6GoOXtD9cZU B1.3 FentSxQGb6g B1.4 Kavq45h0TQA B2.1 vQqQUgu7fRE B2.2 2vcn_bekwSQ B2.3 m4vaIPXCrZs B3.1 ot0PeG0mWk8 B3.2 vvwGJoQvxuY B3.3 rJCb-9-zumc B3.4 EKxz8bXhsBk B3.5 EhvHdTs-AAY B4.1 Ex47iUYqO5U B4.2 uysfh2UvFws B4.3 CMwqREtReRk B4.4 8AHf__aZGI0 B4.5 ymrbxZXiXL0",
      },
    },
    2023: {
      H: {
        A: ["o:T6uu5XAZEwQ 7:09", "w:SP1gQTOYO8Y 7:53", "x:mJLgUB4uufE 10:21"],
        B1: ["o:cKBCbQmUuAA 3:58", "w:rXb-nMHIzOI 3:46", "x:zjcRHqDMyR8 6:36"],
        B2: ["o:iK5C71S4OUE 4:10", "w:rXb-nMHIzOI@3:46 3:27", "x:YQNxl9vfqq4 6:02"],
        B3: ["o:KApqMZBOW-E 14:02", "w:-csfxUPKGTs 14:22", "x:D4wubNdmcCo 28:12"],
        B4: ["o:1zuQ2pdA-b4 12:13", "w:nyrGGgDiEAE 13:16", "x:LfjJuyhoTg4 31:00"],
        einzeln:
          "A1 SeZgvPlbqK8 A2.1 DiwXyAzuY0A A2.2 IMv8e5GMNMw A3.1 3G8s6t0fwXQ A3.2 jOs7yl0uE30 A3.3 v0qO9mTe10E A3.4 BTPfLyAHnGs B1.1 fjW5O2d2Dbg B1.2 fRqYTA3GnmE B1.3 o6qISpJ0J18 B2 dPN5jF5DKRg B3.1 TGc6ljSmr0o B3.2 -XfYLy-JfUo B3.3 2o8v0-qejW8 B3.4 fcry6aj7sqo B3.5 B7CXm8QY_HY B3.6 cfP_EcNbGVk B4.1 Uc6lRS79Hi0 B4.2 CfH-2W2laRo B4.3 aR-LMakGDTA B4.4 THzP4ESktf4 B4.5 DX_oLECPm8Y",
      },
      N: {
        A: ["w:fQzytIaW2go 8:48", "x:gHy0f7T0OgU 14:30"],
        B1: ["w:aa-ockbhrtw 4:14", "x:ttROUDXMB0w 8:19"],
        B2: ["w:aa-ockbhrtw@4:14 5:34", "x:sShA3UaupkM 9:30"],
        B3: ["w:_zKv-wGZgxk 11:49", "x:Gv45Wa5KXA0 23:44"],
        B4: ["w:QP3lVP_0rL0 11:45", "x:on5wja87NVw 24:07"],
        einzeln:
          "A1.1 hb2F0vjYtao A1.2 TL8oxxaVbvo A2 NKVP6iKMCik A3 ZapvzpXCxQU A4.1 rWfZS90WUs4 A4.2 mpPGKV8pMq0 A4.3 qgdGen8Piu8 B1.1 RQ_jROi9BV8 B1.2 YYiX65TEdpE B1.3 _mrd7bxM_FY B2.1 G-IdRj4tIYg B2.2 KzvvUJXsZcw B2.3 RNjdye-UnU4 B3.1 axpgH5VmPQQ B3.2 c5-1I5xPhPw B3.3 JxWaR6qt--8 B3.4 XajjpKCA17I B3.5 JKvUuuM9sbo B3.6 QFtzSAWpKAc B4.1 S9wwHueEm1E B4.2 kAthpIY10MQ B4.3 u-QZwKbNbvI B4.4 Uo4UV-H_Avc B4.5 0E26L2N4nCA",
      },
    },
    2022: {
      H: {
        A1: ["o:ooI2tEGzIw0 5:08", "w:AuIc0w0IOP4 3:26", "x:jNKlgYWbm90 5:48"],
        A2: ["o:i4ChbGgttPE 7:45", "w:AuIc0w0IOP4@3:26 7:15", "x:jFW-akBP7NY 13:31"],
        A3: ["o:FtHSqaN6hpA 4:33", "w:AuIc0w0IOP4@10:41 3:37", "x:WzEjKBt1bhE 5:00"],
        B1: ["o:l8h9YnPkm0c 14:48", "w:PTjDnF859P0 16:07", "x:l-6Y71KDIF0 28:30"],
        B2: ["o:NfXzWGhnDsU 13:24", "w:yJGyOzdgH14 11:45", "x:C4fs2R9V4hs 27:11"],
        einzeln:
          "A1.1 9gYy5iNWh6s A1.2 1FA7JQRjY6M A2.1 UdgyfSRWbGc A2.2 m1jNB-5kXsc A2.3 XEwhdgH49b4 A2.4 Ozup2ahLq-c A2.5 e_wgITJ2uCY A3.1 x1tFVu8QE5U A3.2 -uD759FM3k0 A3.3 8m2LbX59O3w B1.1 IaQJTpYuMJI B1.2 OXiEnoPYLzQ B1.3 FJnhyGEOONc B1.4 1KJDjNdCE9A B1.5 OcuS-WBqUSY B1.6 S3X3TfjjPHQ B2.1 myczNDkL-Jo B2.2 nvfG1BlVQVI B2.3 7ErOdoCUkDM B2.4 L-k2H7IKcN4 B2.5 m0EoVCRuCBU B2.6 vhve9Fgb3hY",
      },
      N: {
        A1: ["w:bqC4bl0Eskk 4:50", "x:R7k07zyth5c 6:03"],
        A2: ["w:bqC4bl0Eskk@4:50 5:56", "x:_-A7hcITjbY 12:58"],
        A3: ["w:bqC4bl0Eskk@10:46 4:26", "x:yi8CPkKMNdQ 7:07"],
        B1: ["w:tROZCOCvvUA 14:53", "x:hFQWDM7HoSE 25:17"],
        B2: ["w:KHaJXnRsnqI 16:16", "x:6hBmtfry1GU 25:37"],
        einzeln:
          "A1 tpwuEE0VpX8 A2.1 MAylr2-0k2g A2.2 HauKeoAnB14 A2.3 NbnBsGu8bGQ A2.4 2nYtYldCVd8 A3.1 DDw6XYyZOjw A3.2 SVipy0QhS50 B1.1 EZ0mdgxGi_U B1.2 a39LVhBMOPA B1.3 3njMftkdWP8 B1.4 1M0dr6-_gYs B1.5 2q3He3-1q1o B1.6 a1SVwooV_nA B2.1 nze6TuN6EtA B2.2 aRdR72vBsq8 B2.3 zeXrS7Jg0AY B2.4 Ow7B_CqfX1E B2.5 XTgAfGqBOuk B2.6 RMCgokc7U2s",
      },
    },
    2021: {
      H: {
        A1: ["o:RGyjM8aRyww 4:37", "w:0DCEbHq2GCs 3:51", "x:KWR1tJjYTxA 5:40"],
        A2: ["o:ThwTsltXoCM 9:32", "w:0DCEbHq2GCs@3:51 9:55", "x:xIzEljS4mi0 15:32"],
        A3: ["o:AZWKScs-6FE 5:19", "w:0DCEbHq2GCs@13:46 3:21", "x:ufGgrNyaWKI 7:02"],
        B1: ["o:F7Bs4NWftdE 15:27", "w:fFKUvOwy3Ng 11:39", "x:Nk3d28Rslb4 29:12"],
        B2: ["o:UbdFVwJGzGk 14:34", "w:bDuCoGO0Y9U 11:52", "x:7qr5YfcjLfA 24:50"],
        einzeln:
          "A1.1 5csZIxi_n1Q A1.2 NQUB6_gfmdA A2.1 G23o4mDTdKA A2.2 q3Gl5dHQQm0 A2.3 TBh89uqPAp0 A2.4 xAp6EPOHvks A2.5 Xtrj7CX-jSM A3 87STWatKs4Q B1.1 8xWj_JY1hfo B1.2 Jp1U0LAvMQQ B1.3 Ynu9OETFW64 B1.4 eoMu7KY2sHU B1.5 K9Kf8txpxng B2.1 0vZnGlMPZAo B2.2 qAkX48ySnRo B2.3 RJWyovGmkZ8 B2.4 OASYZa1ieY4 B2.5 Om06DZsWLG0 B2.6 1FzaCgi4s6w",
      },
      N: {
        A1: ["w:SymXcFLBKOs 4:15", "x:nPOc3V9KgEI 6:33"],
        A2: ["w:SymXcFLBKOs@4:15 8:18", "x:iC4x2RLgsW8 18:11"],
        A3: ["w:SymXcFLBKOs@12:33 4:29", "x:SAXlOtmjMOI 7:59"],
        B1: ["w:9qoQFSh4pBI 8:48", "x:bMcXdr9OOL4 17:12"],
        B2: ["w:DZ0A6hHrq3Y 14:35", "x:I1LynnxxvM4 24:38"],
        einzeln:
          "A1 hxQYkVpKSLc A2.1 dPs8MDjmJC4 A2.2 xJ_TpXkufYA A2.3 ZQdNaBMJAuE A2.4 8Ig3hQUI_h8 A3.1 9fnxmv-Ci4s A3.2 ppq_pSWs238 B1.1 OoK0EizMKMU B1.2 PIBCCVVXc8k B1.3 kCQ2-pGDaZI B1.4 z3xnXO8JlW8 B1.5 NpjciNM1dhs B2.1 uOnqdQlqkdE B2.2 bF5egGnszsY B2.3 eKnvrAT4VCk B2.4 3yG5BTlxhdE B2.5 YR2iJ_5ZjSo",
      },
    },
    2020: {
      H: {
        A1: ["o:Dc9aaf3DJh0 3:51", "w:eNMZ_2FiamI 4:05", "x:ydKSPeqbfaU 6:25"],
        A2: ["o:LFUOez9702Q 10:39", "w:eNMZ_2FiamI@4:05 8:15", "x:w-gT4HiewaQ 14:11"],
        A3: ["o:GrFqJPAxrjU 5:27", "w:eNMZ_2FiamI@12:20 5:02", "x:9J14hXfxvcY 7:35"],
        B1: ["o:0mMUE19xiR8 18:32", "w:rAdrP6AOqRk 15:56", "x:UfWCz8A3vJo 32:24"],
        B2: ["o:bOtdn2jIV9M 15:22", "w:Ej4LlvbCs80 16:43", "x:hq8fG9sXgjk 34:03"],
        einzeln:
          "A1.1 RFPer9B4eE0 A1.2 uhCt3neWi80 A1.3 MIt0sHEoepU A1.4 5iM5j4BofkU A2.1 1-Mxsa8wdkM A2.2 e6zJyBMXTG0 A2.3 igd1rxVhM0A A3.1 m0U05VKaDw0 A3.2 Z1JH9YMtmOk B1.1 AtPVI1x0LCc B1.2 AYEDxglHL7g B1.3 RPU2ayiWGdk B1.4 a2ujjU993wM B1.5 XURZhxAOFao B1.6 Ho2DS7EPuiA B2.1 FDDJz3paEbo B2.2 84Ps66g0MAU B2.3 uos1CD4XWoc B2.4 EFbvf11gcz4 B2.5 EfKLwoaS2Ss B2.6 ysH8X3ETYc8",
      },
      N: {
        A1: ["d:HC3FMY8qwVM 4:53", "t:fq1AcBkxKiM 6:50"],
        A2: ["d:yzYPHsz_i6M 6:24", "t:eJMKOj1D_T0 12:13"],
        A3: ["d:yUsyDb9errM 4:28", "t:Yt-ibfWNQZk 6:36"],
        B1: ["d:zM8Y3QV8xII 15:13"],
        B2: ["d:l3ouP_xrbdM 12:42"],
        einzeln:
          "A1.1 nerZHRi_180 A1.2 p32llBm6xA4 A2.1 -lp7CLpnKC4 A2.2 oApwn6a92_o A2.3 Pkgb_gxMM5s A2.4 v9jMg8ZQyRw A3.1 PP4VAKOUUrk A3.2 Wcwv286XNK0 B1.1 ZaQTs92_6ps B1.2 P6wo_LTuMgI B1.3 khx56T73u78 B1.4 cjY03f05Ink B1.5 my-uulX0nrI B1.6 QK41k_85_EQ B2.1 0DvuLINoymg B2.2 IIiQPEALeHA B2.3 gxlal4rNI8E B2.4 6KShWchiAOc B2.5 z__9Cbav008 B2.6 VdPkDTk6q6I",
      },
    },
  },
};

/* Lösungswege zum Lesen bei serlo.org. Vier Nummern je Jahrgang: Haupttermin Teil A, Teil B, Nachtermin Teil A, Teil B.
   Die Nummer steht in der Adresse, zum Beispiel https://de.serlo.org/mathe/336335/teil-a */
const SERLO = {
  m1: {
    2026: [336335, 336336, 336337, 336338],
    2025: [326824, 326825, 326826, 326827],
    2024: [312348, 312349, 312350, 312351],
    2023: [288941, 288942, 288943, 288944],
    2022: [272220, 272221, 272222, 272223],
    2021: [232931, 232932, 232933, 232934],
    2020: [180389, 180390, 180394, 180395],
  },

  m2: {
    2026: [336340, 336341, 336342, 336343],
    2025: [326939, 326940, 326941, 326942],
    2024: [312343, 312344, 312345, 312346],
    2023: [288946, 288947, 288948, 288950],
    2022: [272237, 272238, 272239, 272241],
    2021: [234077, 234079, 234080, 234081],
    2020: [180422, 180423, 180424, 180425],
  },
};
