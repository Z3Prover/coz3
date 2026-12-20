// Why Vampire wins: log–log speed scatter of the 2,079 shared solves (Vampire time × Z3 time). Vampire's 1,448 faster
// solves mostly sit in the start-up corner (both < 0.1 s: 1,213); beyond it Z3 is faster 491 vs 235. The Peak drops
// the 311 Vampire-only proofs onto Z3's 5 s timeout wall (198 under 1 s), then a proof-depth ladder (ALG281^5 family)
// shows why: saturation derives the term j(j(c)) that instantiation would have to guess.
// Data: node hoz3/refresh/why-vampire-wins.mjs --file .cracktro-work/raw/HOZ3.md --points (Z3Prover/z3@geoff 1cab5fbd,
// Z3 92be8aed6, Vampire 5.1.2). Refresh plan: hoz3/refresh/why-vampire-wins.md.
(() => {
  const WVW = {
    shared: 2079, vampireFaster: 1448, z3Faster: 621, ties: 10,
    corner: { n: 1353, vampireFaster: 1213, z3Faster: 130 },
    beyond: { n: 726, vampireFaster: 235, z3Faster: 491 },
    vampireOnly: 311, under1s: 198, itpSeu: 104, z3Only: 371, itpZ3Only: 81, itpVampireOnly: 91,
    exit4: 363, exit4Z3: 4,
  };
  // Per-problem times in ms, base36, 3 chars each (helper --points): shared = Vampire then Z3.
  const WVW_POINTS = {"shared":"00x01z03l03e1ro02f0oc02c1fx03b1el02n02f03d02n02s02r01j0h702m06001p05o01w0ea02102g01m02o01l03a02b02e02003c01q03f01o02z01u03501p09o03d01z01g3j801c1pm05w00k00y01501p00q01s00p02100y04900m02f00l01z00t0eh00p01z00k01g00h00z32702w00i00w00c01b00f00s00g00s00i00r00h00t00f01t00j01l00d01r00g05z00g02k00d01q00d01l00d00u00f01q00h00w00y00x00j00x00g02000f01t00k01l00i00z00j01000m01w00i01000i02400q01500j00x01200w00m00s00z00s01300v00r01l00n01n00l00x0ne01601700v01k03j01400w00q00y00i00w03a00w03q0260b219w03f0uc02c0350aq0mx2qd1hc0aj0f302x0q60210r601p01z01k0az0at0k503823q01l01i0am0n607b01f0b00sf00y02108n03g01101t08y03601201b09i01p00t00v01301h00r00r01901y00r01a01401300p00r01a01o01j01c09301z01500u02403y01b00v08p01m01x00u02v01e04r00w04v01305901405t01428x0121g504k02501u03m01200l00m00v01n00s01m00p01900z01i02200x01h02d0190rq00l00w00p00w01401p08401f00p00s01h01u00o00u01r02q01b01800y00t02x07p00m00u01u08t00l00t01400v09k01z01700v0nm01z00m00y00x01r0fh0hf00z01101k01400p02j0890vo0b40c00p60b00a50ep0ag0ly0270ai0ao09401q02408g0860ad0rx19f0ou0at0c10850ic02k0ky02o1an0200g40fn0la04x0bo01n03k02o0ng0ar0d607s01l0a507i0360dl02d0ap02r0oq1l40l20cq0dp0aj0aa04n0830af0sp0bm0mk0ce0aa0vc0t90ad0be0fs0qe0cm0im0as03p0bf0dl0dk0fw09408h01601600o01600p00w00x01000u0111kf01e00t01u01d00y01401p1nb01s00k00x03u01a00m00x08801128s01x00i0al00v01e00k00q00o00v01402000o01u00q01o06i00x02t00z02j00u01900t0ho01c00q01n09p02700v01502201200r00r1vp01400w01f01300v0b108e0au2v20am2ac02f02o02h0du01g01301m01103506808807x0390540981d102803501q02601i06308c0lz08d04d0bc1fc01o03j07v24g0ap0450b83m002p01d03701g08c05z0c83op01v03m01m02a0f80390ay1d307p02z3qc0770h41y21lu08u09k0621tp0c402m03q0200241hy0451it0g202e05a25l05i0if06h0b40eo01l04d0bd0gp32e0uk01t02i01y01p05801z07w06c07o0220aj01q0am04c0210v10ce03x0cv1li0bz0tk0g10hw0b903e0bg04o0a703u13706600h00n01s1520a00df0d11ko00v02n0ag0mi0a72a70az3bk01y05w1jc0482zu0q001f03401804m01k08103504209z0zl0a40v50d908g0c90mh3rs05l0e10590fe0bi0b80610cy0az0al06i0au0u608u05008o0ao0as04d08c0cf0ac0530al0f20an05z0af08r0b404n0c808f0b404i0az0770aa05c0a406u0ab0500aj07201w2hd1og02q0bf03n0ar0c40bm13s0at08e02306s13b1td08u02z0210b80a005f09r0es07e06o01g0ah0am06t0bd0eo07g04v07n02z09s07g0ao06402g0eu03421o08g12q01d0370130dz02103b01p0de0aa03i0af0up01y03y01r0590ah0370ah03r0ad02g0a502n01c02z0ah05e1h805901d05q0170r703805q08502x06w05b0b005y0b903b0gx03l03v05201h03002v05e02704k02c05n02b02y3te07n03g05f02o2al0ab04e0a33pe1jy3nf02m09n02d1k300s0as01v0lz0cy04y0e80yi0a92ly0ad0rv08603v0a506s0ao06g0a52an07x06r0360qu07d03g01u1440f00z105y0322y00rr0ab0530ab36o02t06001j0u50at03u0hh03k1hf29w0ch04u12p15307506007i0nf07804i01i0k608u0mm0a604w0a50pn0dm07a0ea0440a408w0ab0430al04j08p04f0d33dh02p0az02k0630a20410a62vj01l0250a503r07q09z0bk03z0a104f0a73rv1ix07w0e80of0ab03m0a91al0ea0630a30f50ai04i0a80f50b805v0ar14z0b507w0a71rk0bh0460am0hq0bm05f0fi0fq0as04b0a40mi0a603n0ai1c202l08j05m1ko0f505m0c00gr08u09601h0av02302901o01z0bp07v0ae03q0bo07q0ae06j0ax0w802503108m36j02a06g01s03d0da1yz00l01800k01a00i01000l01d00i00q00h00t00h0190ar0130wy01h00g01m00i0170g00140j201k0io0150as02g0j602h0im0100im0120oe01303h02300w01u00w01n1cw01500f01l00i00y04h3no00e00r00t01g00g01500h01c04o01s00j01s00k01y04g01a00h02l00r00r00e01300h00t00f00x00u00z01800r01t00u01j04t01t01s01d01o01901p00u01501300s3c33iv01400u00m00s01v01s01000v00o00u00y00w01101101501h00w01o00y01c00z01m00q01803d03000j00u00g01l00h01100i00t00j00t00d00v00o01900i01v00n01e00h01100i00u00x01g00n01p00k01400g01m00j01l00q00t00l00u00l00w00l00y00g00u00j01i00j01m00h00n00k01k00l01t00k01100j00r00c00t00j01f00h00y00f01000i00s00j00u00h01p00h03o00g00x11v01g00h00u00j01p00g01w00e00v29t04t00h00s00n01c00h01x00s01000k00w00o01f00h00w00n01b00l00p00j02800h01200j00u00q01i00h00u00h00v00n01e00s00s00p00v00m02100o01100m01000o02p00q00x00m00p00i01000i00t00i00v00j00u00e04200g04300h00q00m01500m01400j00x00f01100p01200l00u00h01n00m00x00u01600n00r00j01h00l01000m00p00h01e00z01g0ma01m01001500h01j0d201222s02300j01500o03l00l00u00l02001a01b00n01d00l01c0ap03x0ps04g00v0ql02704g00t0900ew04c02c01x01401k03e01f01b01i04302e01402b01h02800t00w01000x00n00v00z00w00h01402j02l00n02s00n01y00h01n00i01400i00y00t00p00h01e00h01a00h01e00j01q00i00v0bs02200l02h00f00p00g00q00h00t00f00z00k00t02v00z00i01000j00s00i00z00i00u00h01a00u01300q01200g01j00m0250r901a00i00o01c01900h01f01200z01500y01400x01602101701e02u02s0d204500j01g00m01m00k01i00i01q00i01600h01x00i01300f01700h01s00h01b00f00n00f01y00e00o00f01m00g00s00g00s00g01100f01l00g00x00g00v00h00q00g01n00h00s00e00m00g00t00f00y00j01c00e01500e01600g01f00d00t00g01g00d00r00g01c00g01c00h00w00i00v0jg01o00e00y00e00s00d00t00h01d00i01f00i01h00g00n00i00u00h00z00g00u00h01r00g01o00i00v00h00t00e01000h00x17p0200b201y00h00w00e01000i00u00e00t00i01700h01300g00r00i00r00h00v00h01300i00s00h01j00h01f00d01000d00s00j01700g00w00g00q00h01d00f01f00k01000f00q00h01400g01n00h00u00e01d00f00n00e00y00h00u00g01000j01100j00v00i01h00k01k02800v00f01000g00v00f00o00g00u00e01f00f00w00g01k00f00z00d00u00g00w00d00n00g01600g00o00i01c00h00w00f01e00g01e00j01e00j01000j01100j01f00l01800j00v00i01500k00x00k01000f01500k01200k00s00h00w00f01j00k01000j00t00l00y00i00y00h00u00i01100g00t00i00w00k00u00j00u00i00w00f00v00j0110dp00x06r01207101006g01800l00y0u601100r0110nu0160er01800k01314t01a00n00x01501m00j01g1om0eo00r01100n01q00l01000i01j00q01g00m01700m01300h01s00x01p00q00z00l00w00h01i00q00z01o01r00m01802200v00m01g00n01200g01e00h00x00o00v01o01500j01000m29p00h01s02x01501f01000o01r01f00w00p01400i00v00p01500f01k00q01j00h00t00s02400d00x00q01q00h01200o01m01201600g01i00r02j00h00u00o01101l02k00h00q01v02e00e00u01401700k01s0c301600n00x00h01200r01000f00u00z01601f01h00p01t00i01f00q01d00g01a00q01o00g01100x01600h01600t01a00h00w00w01k00e00z01101501s01k00n01o00d00t00r01700g01000t03400h00v01001900g00s00u01900g00r00w01g00j01300q01000g00t00s02600t01w00u00x00e00s00g00y00f01900r01n00g01300v00x00g00l00w02w00l00u00k01e00s00u00i01l00h00p00r00y00g01n00p00v00f00o00n01x00p00v00x00y00l00w0oi00z00w00y00f00o00u01700h00q00u00y00h00p00y00z00g00w00z01j00h00x00y01w00g01v02801g00h01503001k00g01s00v01r00f01t00w01900f01h00x01j00g01x00i0110fn01r00h01v07k01w00i00w2vn05100e01i00j01r01306q00h02601305f00k01s08e04300i02201002g00j02000l01p1rh03c00h00v01701t00f00y1f103y00j01901301z2u802900g01300t01408b03500i00n1t301m00i0151t703z00f00q1f702403b00t00n01b0mz02100j00x03v02200o01101o01h0nl02700h01t09t07g00k0231r904300l01600n01401b02000p01027u00z1fg02603e0180no03p00k00x11b02800i00u00k02308502h00i01a08803000f00t07y03300h00q07m01900f01i1vm03k00h00z08d03t00j01200j01l1vf02j03e01q1vi01o03h01v07o02z00j01908k01q00p01f01l02v08e02400k00s08d02h00i01300j0141e701800p00s0bo02x00i01f08402p00i01308c02300i01108701h00q01109a04c00i02201l01s0930gq00i01v00g01o03e02200j01000k00z08l02200h00x00j00y02102f00m01201g02800j00z1ta03b00i01p02j00u01h04100d01o08f0oi00g02801f03s00h00x00i01s08y03u00e01a08403200h01300n02001904300h00v0930tg00i02i00j01o00r01600l00z1ak0211hg03800h00z00k00v09202800h01208n02900l01a01801w00f01g01c02g00g00w01i03j00f01y01q02k00j01c03y02504h02o00g01001h01n00r00v00j01z1jh04r00k0281jf02u00h0221wt05800h02f2wj05u00v02303i01j0th01h01i02003q01409x00y00g0193cc04500j00v37i04g00k01805p01407101r07u01108q02306e02200w01109b01i00g00v01m01a00h00u01d01i00i00o01h01l00g00z0am07506v00u1xh02s03k01h1wx03403f00w09702n02307v00i01z03u03c01g0360bf07i00m00z0cy05y36q03u00w01203c10j00h0191gu05000m00z02e03m00l00w00j01y0bg05w00y01e0bc04800o01a0ay05900r00y09306000i00z0ao03j00h01203403e00m01a0a903l00g00u00j01f0b403y00q0130dc01b0cs05100m01b0ca03j00i01p0d303600y02c01001400q01w02o01c0a903r00k0100bt03c00o01606q01t0dl3rv00j01h0b007n00l02a00u02c0ah03w00h01w0a005d00l0220ad03y00i01q0a004700h01h0br08802501b06o01i0a104200j00u0ba03300k00z0b505200f0130aw02200i0160be02i06y02e0bm06k00m00w0c404e03m01v0cy06700m0280c90540c804r03k00z0c205s00q0110d303q00m01i08z0950ap06v00h02800j00y00f01q0bx08u01101504g0250e002i03o01r30l0230ej0280ew02e00i02r1k805h00o02002o07800j01h00n00y00t00z04x04900r01803p00y00n00w03904h00j01203f01800o00z00q01c3bg07000t01w0bu06900j00y0ap04e00h00y0ax0c300k01k0cb03y00g00u0c402g00k00x26403604p02403u02d00i0153ef0ul00i01d1z307w00i01n1mc03j01400t1lp03s00h00u1ly04800h01200i0131m104y00l00w00l04i00k0130l303z0wl02f00h01h0b102s00j00r02q05i01o01p00g01v03304n00p00x00k01m0is03p00f00t13d01v0db04p06u0130dt07l00h00u0gp04l01h00u00k01601002e0af08t00g02n0ad07n00t00x0a806606u01b1z001j00k02100v02000h02700i01700d00p00d01n00b00y00b00s00f01g00h01g00g00w00g00u00h00s00h01g00j01o00j00x00c01e00i01400e01800h01t00i01n00h00x00e01u00l00x00i01a00l01h00u01200h01a00f00z00p01000m00q00l00o00i01000d00u00k00t00g00t00d01100h00u00k02600h00x00g01p00h01d00k01l00e01j00z01b00k01100f00x00j00z00j01l00s02708u01t01i02903k01l00h01b00s00t0ne01600i00v00g02500h01l00k01j00g00q00g02f00h02800d00s00g00v00o01k00e01n00i00v00g03600g00z00g02800g02h00g02501400w00d01p00i0133dp00z03n01100g02200e01o3a101703b01600h04g3cj02300k00w06201406801608a02a0by02f0f80260bf29p14o02l07m01o06o01m00u01400p01018r01a00h00t00k00v00g01w00l01w00i01x02g03b06l04m00s01x00r00z0em01407501100k00x00l01900l01106o01e00j00u00g01u00h01e00i01o01401n01901k00x04f00y01600w00o01u01f01500t00v01w01201200p00w00p01j01a02100t00s00s01801601n00i02201001w00q00s00m01f01w02f00k00v00o00u00m00r00k01e00r01q00o00q00r00o00j00n00j0143cr01e00k03c00l03400o00v00u01y00j01500r02500w01904101z0bk01100j01400f01g00g00o00s01000i00x0eo00w00o01j00m00v00n01000i01u00i00p00g00v00o00x00o01q00q01t09j01w03003s36r01237y02000k00x00i01k00g01h00d01k00v02400f01x01701k0bo00w00h01x00d02001d00q2ck01600p02200t02k01002i00y02i00z02400g01300j01600g00z00h01t21x01t00m01000i03c00p02n00n03l00f01f00i01700t00z01g07100h02c00l00y00k01d06n01200h01r00m00y00g00u00j02a00e00z00i00x00f01m00h00t00j01903j01e00o01g00h01h00m00x03d00w17702m14o01917101217800x12l04f12g03u17d02b01700o03c00q00f00q00g00x00h01000o01004j01700l02100h02000g03900g01q00h00w00i01h00l01l0ep01700l0cm14o00z05d01800j00t0i101n00k01800o19n00l01300h00q00g01f00j01b00j01300k00r00i01g00h01t00k01400l01309400w09a01n00m00v00p01200i01g00l02w05v04300q00v00k01800i00z00j01p00y02200h00z04p00y00t01f03u01w00i01n01302007k00u00s00z00r00t01i00t01800u00m00w00s01600r01300k00w00j01x00o00w0l501q00i01t00u01f01c0140au00w09y01709b01f06s02w0b20220ac01s01i01u00x01b00q01002a00x01h02t01i01p01601p01501a00v01400r0110az00u01501b01i01001d01o01u01m0gl01i00z02h00l01900m01r01x01800p00u00h00y0fn0280e10a60im09t01j01p09w04a0f80dr03c04b03w01y1tk03n03h02203i03102x01n1we02403502801q01k00n00x00t01900w01b01a00v00u00t00q00z00n00x00h01400n00w00g01400n01c00n01f00j02m01002i00i01200h01n01201p00w01i00j01700i01t00h01s00j01100h01800k00u00i00y00r01i01101e00s00m00h01a23q00q00i01c00h00u01b01b00k01d00i01800n01500l0160b901600i00q00i00p00i00w00i00n00j01700g00y00j01n00j00o00k00q01600u00m00q00v01l01000u00i01100g00p00g01c00y01o00t00q00l00p00m01i01b01m00n00s01601100y02501201800o01802b01d00l01100i02400l00t00j00n00i00s00l00w0mt02a00h01d00j01d00v03t00x00r00v00q01n00s01p00q01t00s01w00u01301501101201n01c00p00y00t01700k01a00u01a00p00p00o01z01101o00q01400i01300s01c00i01h00h01600h01k00i00o00m01f00l00z00y01t01600x00t01g00p01z00o01w01000x00m01000o01000q01200m00q00q01a00k01i00l01f00u01n00k01100x01d00p00w00m03e00i00v00h01g00k01500i00n00u01a00l00s00q00q00i00v00h01k00h01n00s00p00q00z00w00r00o00q00l01h00j01c00i00t00n01200j01000u01a00j02400q00s00j01100o01100h00m00m00z00n00t00t00s00g00q01102m06i02100w01q01d01i00l01a00p00q01c01700l01u01g02a01b01f00k01900h00u00g01m00h01i00j00v00n01100o01a00r01k00i00r00l01000k01300h01i00i00r00p00n00n00q00z01a00g00o00n01a00s00o00i00p00k01b00j01a00l00s00q00v00r01p0mu01j0xm01003u00o01001t0vt01g00p00r00k01300m00u00m00v00n01e03x01n00p00u00q00y00i05y00n01x00n01u01l01100n01p00j01902801001201r00k01101701f00p00v00v00x00q01h01000y00v01001600u00j00y00w01t01802402q01300m01n00v02c00n01j00k01g00m01500o02f00h02g00h01h00n01f00t01m00m01f01b01700n01900q01400m01000p01v00l00u00k01l00y02808502800q01n00t01a00o01d00z01800i01o00g00v00n01h00k00u00u01g00i00o00o01f00l00z00n01h00k01q00o01603i01400l01r00p01001b01i00l00u00l01i00s00t00k01302r01z00t00n00m00n00t01x00h01u00n02d0qg01012n01l00n01200o01t00i02500s01m00r01q00j01h00j01100k01i00s01600i01k00y01900g01i00v01o00h01k00j00v00i01l00i00r00k02c00u01200m01r17502o00t02500y01200k01200j01p00i00s00i01300r01a00i00x00n01a00t01n00t01000w01200j01e02701600s00r00j01f00h00q00h01600l02d00j00r00l01m00l00w00z01701701001901n01n01b00i01f00i01002101e01i00y02101k02f00t03d00x05v0100bj01b0hb01a0h301001t00x00r00z00r01k02n01600n00p04301800y00t00h00p00h02009t0140aq01u02v01200i0180b501i00i01300l00s00g00y04900x04401304a01304401b04601d04c01900k01501501f01301c00i01r04401j04701a05z01p01501400s0140bs01200o00x00h00o01e00o00u00p00h00o00k00n02101l01u01700r00x00x28200i0130bc06f2tt03501h04o13k0ye01l00r01e00t04d00t2vt00y00t00w01100t02e01900q01t00y02h00o02f","vampireOnly":"19e16017a1qg1qw3he01300z01902201102s01i03j02c01m1gy08n0ca0cr02p0am0c83601m00ad1r801r02b0jd01s0c002d0a60f90ge02n0cp04703n02g0fs0fa0140100fs34u01200w0fa0oo0ca1iq03i0c40h408r0bb09c0910d50cf0hv1l71ky1lo1rj0gj0cp3kr0dq0ol28206x0so3o50co1l80fr0fi0o80ol0a416j1t61j11x215d07y2sa0f709n0d40b200j0bl09n0d20bb0c90dl1hq0b30ba0au0fk0bq02a09u01r1jc1jk0a60aq0d20ag0aw1ja1iy0i91kg01l0dx0ag1gz0ae0oq13301s01l0ff3ct0od0o41i10pb01v01s1ji1jt1jf0300ht0cl02709s0ed0j20aq01p01i0da0da04m0a50840d30dw01r02f01u01u07207f0az0vo0eh1sd1sr1t61up3ec3dt3ca3dq1qo1n41oz1ne1p31o91nx1o21nt1ns1o11or1wd1o31pg0ad3fr1yd2071yt23d09x0pm0oi09w0by0b51io12214t07902g00r00t00p01003q1fx39d2v103e03t2v811t09v20h2s20nm12d01r0bf0o31wg3210az06k33a0d204638x0du0dw07a0c807006u0ak0c23ad39n33r0lw35601u0ra04y1pn04c03v0if01s01h0ar1zj18100z00z3nt0hh2o30rv04b0b30gr14o02u0791h50i033j0tt1j70c806z27b2oc1h21kg1m50am0dq0el0mf0m73if39c03y03v38p0393gz38p0pc1lu2um00j07m02b13n0ew07l01v0s202x0q10rk","z3Only":"03m02t01u01t02i0iv18x1pt17o3bu0qs1ig01d01v01z00u0190og1e91li07k0z60oi01301901404o0a40ak09908b0gg1gp0g00v319h07s1t91os1yv19k1bw0uc1o60un28j0od0z50rm0qt1i203g05u0260ch0db0o711u1hp0pd2z30u30jg0x60ur1170cr0gb1112im12p1mw0wq16g2g82952vq38x1rm37i1et0690fl0cw0gf0ia1ie1ay0wv0ke0qb06v16o1gp05p01h2mq2dj0r023g0wn0aa0422b20b403x03t0d20fm04609a0bz0760a106d09q0p009w03m03u3lx04r28k3rx3ij1mm1ni3iw32632r34n2lt3021ns3161pc3961d43751ic1vd1n81ya1gf2qd1ph1r41ub29124m1wh1nu2da29k2c23qx1lt3301ss1p71n41hk1e41qm1sa3lr1ih2zx1ep1pa1nz25e22h20h26j01d02100u0280gu3uv2fl01700v01101101g09l0ck1x000o01f01401101601h00z00v01k01206p02602205n04901g01f05x01r02g05w04m02f04201p01u02f03w07i04m04d0632we0740ad30t03o04o1ry04w08c01j00x01104h01p01202902401a01f15w01b01f01001500v01302p02c03q10v01e01f01n09701b02d04601l01501900w01401800r00y01801300q00t00u00r00r00p00q00z01m00t00x01l01001s01p00z00s01n01i00t00w01301801j01j01101s01000y01a01k01w01200y01601f01401801700s00r01001e00t01001m01801800t01l00z01c01100z01x01v01201v0g001i01601t04001w00z00q00o00s00t00s02600u01600o00u00z00t01n01g01k01u00s00u01202a01o01p01c01200x01j01e00y00q02802c01403u03g06300y01k"};

  const fmt = n => window.CracktroMeasurements.format({ value: n, digits: 0 });
  const dec = (str, k) => { const out = []; for (let i = 0; i < str.length; i += 3 * k) { const r = []; for (let j = 0; j < k; j++) r.push(parseInt(str.substr(i + 3 * j, 3), 36) / 1000); out.push(r); } return out; };

  // Plot geometry (SVG units). Log axes 0.01–5 s; wall bands sit outside the 5 s edges.
  const VB_W = 1000, VB_H = 640;
  const PX0 = 96, PX1 = 850, PY0 = 590, PY1 = 150;
  const WALL_Y0 = 58, WALL_Y1 = 118, RWALL_X0 = 884, RWALL_X1 = 944;
  const L0 = Math.log10(0.01), L1 = Math.log10(5);
  const sx = t => PX0 + (Math.log10(Math.max(t, 0.01)) - L0) / (L1 - L0) * (PX1 - PX0);
  const sy = t => PY0 - (Math.log10(Math.max(t, 0.01)) - L0) / (L1 - L0) * (PY0 - PY1);
  const jit = (i, a, b) => a + ((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1 + 1) % 1 * (b - a);

  const css = `
    .wv { position: absolute; inset: 0; color: var(--chalk); font: 400 26px/1.35 var(--sans); }
    .wv-kicker { position: absolute; left: 140px; top: 84px; margin: 0; font: 600 26px/1.2 var(--mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--ui-accent); }
    .wv h2 { position: absolute; left: 140px; top: 124px; width: 1640px; margin: 0; font: 700 60px/1.1 var(--display); }

    .wv-plot { position: absolute; left: 110px; top: 236px; width: 1000px; height: 640px; overflow: visible; transition: opacity 0.5s, visibility 0.5s; }
    .wv.s3 .wv-plot { opacity: 0; visibility: hidden; }
    .wv-ax { stroke: var(--both); stroke-width: 1.5; opacity: 0.6; fill: none; }
    .wv-grid { stroke: var(--both); stroke-width: 1; opacity: 0.18; }
    .wv-tick { font: 400 17px var(--mono); fill: var(--both); }
    .wv-axl { font: 600 18px var(--mono); fill: var(--both); letter-spacing: 0.04em; }
    .wv-diag { stroke: var(--chalk); stroke-width: 2; stroke-dasharray: 7 6; opacity: 0.55; }
    .wv-reg { font: 700 20px var(--mono); paint-order: stroke; stroke: var(--surface); stroke-width: 4px; stroke-linejoin: round; transition: opacity 0.4s; }
    .wv-reg.v { fill: var(--vampire); }
    .wv-reg.z { fill: var(--z3); }
    .wv-d { stroke: none; transition: opacity 0.5s; }
    .wv-d.v { fill: var(--vampire); opacity: 0.62; }
    .wv-d.z { fill: var(--z3); opacity: 0.75; }
    .wv-d.t { fill: var(--both); opacity: 0.7; }
    .wv.s2 .wv-d.sh, .wv.s4 .wv-d.sh { opacity: 0.07; }
    .wv-corner { fill: none; stroke: var(--chalk); stroke-width: 2.5; opacity: 0; transition: opacity 0.4s; }
    .wv-cl { font: 700 19px var(--mono); fill: var(--chalk); paint-order: stroke; stroke: var(--surface); stroke-width: 4px; stroke-linejoin: round; opacity: 0; transition: opacity 0.4s; }
    .wv-clp { fill: var(--surface); stroke: color-mix(in srgb, var(--both) 40%, var(--surface)); opacity: 0; transition: opacity 0.4s; }
    .wv.s1 .wv-corner, .wv.s1 .wv-cl, .wv.s1 .wv-clp { opacity: 1; }
    .wv-wall { fill: color-mix(in srgb, var(--vampire) 5%, var(--surface)); stroke: color-mix(in srgb, var(--vampire) 40%, var(--surface)); stroke-width: 2; stroke-dasharray: 4 5; transition: fill 0.4s, stroke 0.4s; }
    .wv.s2 .wv-wall, .wv.s4 .wv-wall { fill: color-mix(in srgb, var(--vampire) 12%, var(--surface)); stroke: var(--vampire); }
    .wv-rwall { fill: color-mix(in srgb, var(--both) 5%, var(--surface)); stroke: color-mix(in srgb, var(--both) 40%, var(--surface)); stroke-width: 1.5; stroke-dasharray: 4 5; }
    .wv-wl { font: 700 18px var(--mono); fill: var(--vampire); }
    .wv-rwl { font: 600 16px var(--mono); fill: var(--both); }
    .wv-w { fill: var(--vampire); opacity: 0; transition: transform 0.9s cubic-bezier(.4,0,.3,1.2), opacity 0.4s; }
    .wv-w.slow { fill: var(--surface); stroke: var(--vampire); stroke-width: 1.6; }
    .wv.s2 .wv-w, .wv.s4 .wv-w { opacity: 0.95; }
    .wv-zo { fill: var(--both); opacity: 0.35; }
    .wv-fast { stroke: var(--vampire); stroke-width: 2.5; opacity: 0; transition: opacity 0.4s; }
    .wv-fl { font: 700 19px var(--mono); fill: var(--vampire); opacity: 0; transition: opacity 0.4s; }
    .wv.s2 .wv-fast, .wv.s2 .wv-fl, .wv.s4 .wv-fast, .wv.s4 .wv-fl { opacity: 1; }

    .wv-key { position: absolute; left: 206px; top: 892px; display: flex; gap: 30px; margin: 0; font: 400 19px/1.2 var(--sans); color: var(--both); }
    .wv-key span { display: inline-flex; align-items: center; gap: 9px; }
    .wv-key i { display: inline-block; width: 13px; height: 13px; border-radius: 50%; box-sizing: border-box; }
    .wv-key .kv i { background: var(--vampire); }
    .wv-key .kz i { background: var(--z3); }
    .wv-key .ks i { border: 2px solid var(--vampire); }
    .wv-key .ks, .wv-wl .n { opacity: 0; transition: opacity 0.4s; }
    .wv.s2 .wv-key .ks, .wv.s4 .wv-key .ks, .wv.s2 .wv-wl .n, .wv.s4 .wv-wl .n { opacity: 1; }
    .wv.s3 .wv-key { opacity: 0; }

    .wv-lad { position: absolute; left: 140px; top: 250px; width: 1000px; height: 600px; opacity: 0; visibility: hidden; transition: opacity 0.45s; }
    .wv.s3 .wv-lad { opacity: 1; visibility: visible; }
    .wv-lt { margin: 0 0 14px; font: 600 18px/1.25 var(--mono); letter-spacing: 0.06em; text-transform: uppercase; color: var(--both); }
    .wv-math { font-family: var(--mono); }
    .wv-gamma { display: flex; flex-wrap: wrap; gap: 10px 12px; margin: 0 0 26px; font-size: 25px; }
    .wv-gamma span { padding: 5px 12px; border: 1.5px solid var(--both); border-radius: 6px; background: var(--surface); }
    .wv-gamma .neg { border-color: var(--vampire); color: var(--vampire); background: var(--surface); }
    .wv-rungs { position: relative; margin: 0; padding: 0 0 0 64px; list-style: none; }
    .wv-rungs::before, .wv-rungs::after { content: ""; position: absolute; top: 4px; bottom: 4px; width: 4px; background: var(--vampire); opacity: 0.5; border-radius: 2px; }
    .wv-rungs::before { left: 8px; }
    .wv-rungs::after { left: 40px; }
    .wv-rungs li { position: relative; display: grid; grid-template-columns: 360px 1fr; align-items: baseline; gap: 18px; margin: 0 0 22px; padding: 14px 16px; border-left: 4px solid var(--vampire); background: color-mix(in srgb, var(--vampire) 9%, var(--surface)); opacity: 0; transform: translateY(14px); transition: opacity 0.45s, transform 0.45s; }
    .wv-rungs li::before { content: ""; position: absolute; left: -60px; top: 50%; width: 40px; height: 4px; background: var(--vampire); opacity: 0.7; }
    .wv.s3 .wv-rungs li { opacity: 1; transform: none; }
    .wv.s3 .wv-rungs li:nth-child(2) { transition-delay: 0.25s; }
    .wv.s3 .wv-rungs li:nth-child(3) { transition-delay: 0.5s; }
    .wv.s3 .wv-rungs li:nth-child(4) { transition-delay: 0.75s; }
    .wv-rungs .f { font-size: 30px; font-weight: 700; white-space: nowrap; }
    .wv-rungs .f em { font-style: normal; color: var(--vampire); background: color-mix(in srgb, var(--vampire) 22%, var(--surface)); border-radius: 4px; padding: 0 3px; }
    .wv-rungs .r { font: 400 22px/1.3 var(--sans); color: var(--both); }
    .wv-rungs .bot .f { color: var(--vampire); font-size: 32px; }
    .wv-lfoot { margin: 10px 0 0; font: 400 23px/1.35 var(--sans); color: var(--both); }

    .wv-read { position: absolute; left: 1190px; top: 246px; width: 600px; height: 630px; }
    .wv-panel { position: absolute; inset: 0; opacity: 0; visibility: hidden; transition: opacity 0.45s; }
    .wv-panel.on { opacity: 1; visibility: visible; }
    .wv-lbl { display: flex; align-items: center; min-height: 34px; margin: 0 0 12px; font: 600 18px/1.25 var(--mono); letter-spacing: 0.06em; text-transform: uppercase; color: var(--both); }
    .wv-ev { margin-left: 10px; vertical-align: middle; }
    .wv-num { margin: 0 0 10px; font: 800 72px/1 var(--display); color: var(--vampire); white-space: nowrap; }
    .wv-num .z { color: var(--z3); }
    .wv-num.n { color: var(--chalk); }
    .wv-num small { font-size: 32px; font-weight: 600; color: var(--both); }
    .wv-p { margin: 0 0 12px; font: 400 23px/1.35 var(--sans); }
    .wv-p b { font-weight: 700; white-space: nowrap; }
    .wv-p .v, .wv-fine .v { color: var(--vampire); }
    .wv-p .z, .wv-fine .z { color: var(--z3); }
    .wv-rule { margin: 4px 0 14px; padding: 10px 14px; border: 1.5px solid var(--both); border-radius: 8px; font-size: 30px; text-align: center; background: var(--surface); }
    .wv-chip { display: inline-block; margin: 6px 0 0; padding: 8px 14px; border: 1.5px solid var(--vampire); border-radius: 8px; font-size: 22px; color: var(--chalk); background: var(--surface); }
    .wv-fine { margin: 0 0 8px; font: 400 19px/1.35 var(--sans); color: var(--both); }
    .wv-cav { margin: 12px 0 0; padding: 10px 14px; border-left: 4px solid var(--both); font: 400 19px/1.35 var(--sans); color: var(--both); }

    .wv-take { position: absolute; left: 140px; top: 948px; width: 1640px; margin: 0; font: 500 26px/1.3 var(--sans); transition: opacity 0.5s; }
    .wv-take.hid { opacity: 0; }
    .wv-take b { color: var(--vampire); }
    .wv-src { position: absolute; left: 140px; top: 996px; margin: 0; font: 400 18px/1.2 var(--mono); color: var(--both); opacity: 0.85; }
    .wv-cue { position: absolute; left: 140px; bottom: 30px; margin: 0; font: 500 20px/1.2 var(--mono); color: var(--both); }

    .wv.instant *, .still .wv *, .wv.still * { transition: none !important; animation: none !important; }
    @media (prefers-reduced-motion: reduce) { .wv * { transition: none !important; animation: none !important; } }
  `;

  window.CracktroDeck.slide({
    id: "why-vampire-wins",
    scope: true,
    css,
    build: ({ h, s, stepper }) => {
      const D = window.CracktroDeck;
      const shared = dec(WVW_POINTS.shared, 2);
      const vOnly = dec(WVW_POINTS.vampireOnly, 1).map(r => r[0]);
      const zOnly = dec(WVW_POINTS.z3Only, 1).map(r => r[0]);

      // Axes, grid and ticks.
      const ticks = [0.01, 0.1, 1, 5];
      const axis = [
        ...ticks.map(t => s("line", { class: "wv-grid", x1: sx(t), x2: sx(t), y1: PY0, y2: PY1 })),
        ...ticks.map(t => s("line", { class: "wv-grid", x1: PX0, x2: PX1, y1: sy(t), y2: sy(t) })),
        s("path", { class: "wv-ax", d: `M${PX0} ${PY1}V${PY0}H${PX1}` }),
        ...ticks.map(t => s("text", { class: "wv-tick", x: sx(t), y: PY0 + 26, "text-anchor": "middle" }, `${t} s`)),
        ...ticks.map(t => s("text", { class: "wv-tick", x: PX0 - 10, y: sy(t) + 6, "text-anchor": "end" }, `${t} s`)),
        s("text", { class: "wv-axl", x: (PX0 + PX1) / 2, y: PY0 + 56, "text-anchor": "middle" }, "Vampire time (log) →"),
        s("text", { class: "wv-axl", x: 0, y: 0, transform: `translate(${PX0 - 66} ${(PY0 + PY1) / 2}) rotate(-90)`, "text-anchor": "middle" }, "Z3 time (log) →"),
        s("line", { class: "wv-diag", x1: sx(0.01), y1: sy(0.01), x2: sx(5), y2: sy(5) }),
        s("text", { class: "wv-reg v", x: sx(0.012), y: sy(1.6) }, "↖ Vampire faster"),
        s("text", { class: "wv-reg z", x: sx(0.55), y: sy(0.022) }, "Z3 faster ↘"),
      ];
      const corner = s("rect", { class: "wv-corner", x: sx(0.01), y: sy(0.1), width: sx(0.1) - sx(0.01), height: sy(0.01) - sy(0.1) });
      const cornerLab = [
        s("rect", { class: "wv-clp", x: sx(0.1) + 4, y: sy(0.1) + 2, width: 390, height: 62, rx: 6 }),
        s("text", { class: "wv-cl", x: sx(0.1) + 12, y: sy(0.1) + 26 }, `start-up corner: both < 0.1 s`),
        s("text", { class: "wv-cl", x: sx(0.1) + 12, y: sy(0.1) + 52 }, `Vampire faster ${fmt(WVW.corner.vampireFaster)} · Z3 ${WVW.corner.z3Faster}`),
      ];
      const dots = shared.map(([v, z]) => s("circle", { class: `wv-d sh ${v < z ? "v" : z < v ? "z" : "t"}`, cx: sx(v).toFixed(1), cy: sy(z).toFixed(1), r: 3.2 }));

      // Vampire-only: x = Vampire time, dropped from the plot top into Z3's timeout wall.
      const wallY = i => jit(i, WALL_Y0 + 7, WALL_Y1 - 7);
      const wall = s("rect", { class: "wv-wall", x: PX0, y: WALL_Y0, width: PX1 - PX0, height: WALL_Y1 - WALL_Y0, rx: 6 });
      const wallLab = s("text", { class: "wv-wl", x: PX0, y: WALL_Y0 - 12 }, "Z3 timeout wall (5 s)", s("tspan", { class: "n" }, `: ${WVW.vampireOnly} Vampire-only proofs`));
      const wdots = vOnly.map((v, i) => s("circle", { class: `wv-w${v < 1 ? "" : " slow"}`, cx: sx(v).toFixed(1), cy: wallY(i).toFixed(1), r: 3.6 }));
      const fastLine = s("line", { class: "wv-fast", x1: sx(1), x2: sx(1), y1: WALL_Y0 - 4, y2: WALL_Y1 + 4 });
      const fastLab = s("text", { class: "wv-fl", x: sx(1) - 10, y: WALL_Y1 + 26, "text-anchor": "end" }, `← ${WVW.under1s} under 1 s`);
      // Z3-only (previous slide): muted ghost wall at Vampire's 5 s timeout.
      const rwall = s("rect", { class: "wv-rwall", x: RWALL_X0, y: PY1, width: RWALL_X1 - RWALL_X0, height: PY0 - PY1, rx: 6 });
      const rdots = zOnly.map((z, i) => s("circle", { class: "wv-zo", cx: jit(i + 7, RWALL_X0 + 7, RWALL_X1 - 7).toFixed(1), cy: sy(z).toFixed(1), r: 2.4 }));
      const rwallLab = s("text", { class: "wv-rwl", x: 0, y: 0, transform: `translate(${RWALL_X1 + 22} ${(PY0 + PY1) / 2}) rotate(90)`, "text-anchor": "middle" }, `Vampire timeout: ${WVW.z3Only} Z3-only (previous slide)`);

      const plot = s("svg", { class: "wv-plot", viewBox: `0 0 ${VB_W} ${VB_H}`, role: "img",
        "aria-label": `Log–log scatter of ${fmt(WVW.shared)} problems both provers solve, Vampire time across, Z3 time up; ${fmt(WVW.vampireFaster)} above the diagonal (Vampire faster), ${WVW.z3Faster} below. A band above the plot holds the ${WVW.vampireOnly} problems only Vampire proves, at Z3's 5 s timeout.` },
        ...axis, rwall, ...rdots, rwallLab, ...dots, corner, ...cornerLab, wall, wallLab, ...wdots, fastLine, fastLab);

      const key = h("p", { class: "wv-key", "aria-hidden": "true" },
        h("span", { class: "kv" }, h("i"), "shared, Vampire faster"),
        h("span", { class: "kz" }, h("i"), "shared, Z3 faster"),
        h("span", { class: "ks" }, h("i"), "Vampire-only, ≥ 1 s (filled: < 1 s)"));

      // Proof-depth ladder (ALG281^5, documented in HOZ3_PROGRESS.md).
      const m = (...xs) => h("span", { class: "f wv-math" }, ...xs);
      const ladder = h("div", { class: "wv-lad", role: "group", "aria-label": "Saturation ladder for ALG281^5: four derived clauses from the group axioms to the empty clause" },
        h("p", { class: "wv-lt" }, "ALG281^5 · saturate Γ (superposition + demodulation) until ⊥ ∈ Γ*"),
        h("p", { class: "wv-gamma wv-math" },
          h("span", {}, "(x·y)·z ≈ x·(y·z)"), h("span", {}, "j(x)·x ≈ e"), h("span", {}, "e·y ≈ y"), h("span", { class: "neg" }, "c·j(c) ≉ e")),
        h("ol", { class: "wv-rungs" },
          h("li", {}, m("j(x)·(x·y) ≈ y"), h("span", { class: "r" }, "superpose j(x)·x ≈ e into associativity, demodulate e·y")),
          h("li", {}, m(h("em", {}, "j(j(x))"), "·y ≈ x·y"), h("span", { class: "r" }, "rung 1 into itself at x ↦ j(x): the new term is born here")),
          h("li", {}, m("x·j(x) ≈ e"), h("span", { class: "r" }, "rung 2 at y ↦ j(x), then j(x)·x ≈ e at j(x)")),
          h("li", { class: "bot" }, m("⊥"), h("span", { class: "r" }, "rung 3 against the negated goal (orange)"))),
        h("p", { class: "wv-lfoot" }, "Rungs 1–3 are universal equations: no ground term has to exist first."));

      const evSetup = window.CracktroDeck.evidence({
        kind: "markdown", title: "Unequal concurrency: 6 vs 16", file: "HOZ3.md", first: 12,
        lines: [
          "- Vampire: **2390/4495 solved**. `/usr/local/bin/vampire --input_syntax tptp --mode portfolio --schedule casc --cores 1 --randomize_seed_for_portfolio_workers off -t 5`; binary SHA-256 `b9bd7e666a2037920edab3ad3d5a8aeb6e290adf7410ef1ea2edafa056a9e3b1`; 6 workers.",
          "- Z3: **2450/4495 solved**. `/root/hoz3-data/z3-endofunction-92be8aed6 -tptp -T:5 tptp.root=/root/hoz3-data/TPTP-v10.0.0`; binary SHA-256 `a8d02813a7285eed22fbebcfe91f8e6394ad3e5517a34fba1d2abd6a437f1352`; 16 workers.",
        ],
        mark: [12, 13],
        note: "Workers are concurrent problems per batch: Vampire ran 6 at a time, Z3 16. Times include process start-up, so sub-0.1 s comparisons mostly measure start-up and load.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L12-L13",
      });
      const evWall = window.CracktroDeck.evidence({
        kind: "markdown", title: "ALG271–273^5: Vampire < 0.05 s, Z3 timeout", file: "HOZ3.md", first: 67,
        lines: ["| `Problems/ALG/ALG271^5.p` | 0.039 s / Theorem | 5.000 s / Timeout |", "| `Problems/ALG/ALG272^5.p` | 0.035 s / Theorem | 5.000 s / Timeout |", "| `Problems/ALG/ALG273^5.p` | 0.045 s / Theorem | 5.000 s / Timeout |"],
        mark: [67, 68, 69],
        note: "Columns: Vampire, then Z3. Three dots on the wall, far left: sub-0.05 s Vampire proofs from the ALG270–289 family where Z3 still times out.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L67-L69",
      });
      const evProof = window.CracktroDeck.evidence({
        kind: "markdown", title: "ALG281^5: the rewrite chain", file: "HOZ3_PROGRESS.md", first: 261,
        lines: [
          "**Informal proof.** Write multiplication as `*`, the left identity as `e`,",
          "and the left inverse operation as `j`. Associativity, `j(x) * x = e`, and",
          "`e * y = y` give `j(x) * (x * y) = y`. Apply this identity again with `j(x)`",
          "as its first argument and `x * y` as its second. The inner product reduces to",
          "`y`, so `j(j(x)) * y = x * y`. Set `y = j(x)` and use the original left-inverse",
          "law at `j(x)` to conclude `x * j(x) = e`.",
        ],
        mark: [263, 264, 265, 266],
        note: "The investigation's proof of ALG281^5 (Vampire 0.034 s). The ladder restates it as superposition and demodulation steps.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3_PROGRESS.md?plain=1#L261-L266",
      });
      const evShared = window.CracktroDeck.evidence({
        kind: "markdown", title: "One shared solve per row: ALG001^5", file: "HOZ3.md", first: 15,
        lines: ["| Benchmark | Vampire time / result | Z3 time / result |", "| --- | --- | --- |", "| `Problems/ALG/ALG001^5.p` | 0.033 s / Theorem | 0.071 s / Theorem |"],
        mark: [17],
        note: "Each dot is one such row where both solve. The 2,079 / 1,448 / 621 / 10 split is counted over the whole table by hoz3/refresh/why-vampire-wins.mjs.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L15-L17",
      });
      const evExit4 = window.CracktroDeck.evidence({
        kind: "markdown", title: "Vampire exit 4, Z3 Theorem: 2 of the 4", file: "HOZ3.md", first: 196,
        lines: ["| `Problems/COM/COM155^1.p` | 0.026 s / Exit 4 (no SZS status) | 1.617 s / Theorem |", "| `Problems/COM/COM156^1.p` | 0.026 s / Exit 4 (no SZS status) | 2.225 s / Theorem |"],
        mark: [196, 197],
        note: "Vampire exits 4 without an SZS status on 363 problems; Z3 proves 4 of them and times out (251) or gives up (107) on the rest. Counted by hoz3/refresh/why-vampire-wins.mjs.",
        href: "https://github.com/Z3Prover/z3/blob/1cab5fbd7b5dd4071270ce970b83f61d4e9af4a4/HOZ3.md?plain=1#L196-L197",
      });
      for (const e of [evSetup, evWall, evProof, evShared, evExit4]) e.classList.add("wv-ev", "cr-evb");

      const panels = [
        h("div", { class: "wv-panel" },
          h("p", { class: "wv-lbl" }, `${fmt(WVW.shared)} problems both solve`, evShared),
          h("p", { class: "wv-num" }, fmt(WVW.vampireFaster), h("small", {}, " vs "), h("span", { class: "z" }, String(WVW.z3Faster))),
          h("p", { class: "wv-p" }, "One dot per shared solve. ", h("b", { class: "v" }, "Above the diagonal"), " Vampire was faster; ", h("b", { class: "z" }, "below"), ", Z3."),
          h("p", { class: "wv-fine" }, `${WVW.ties} ties · medians Vampire 0.029 s, Z3 0.052 s`)),
        h("div", { class: "wv-panel" },
          h("p", { class: "wv-lbl" }, "where the speed lead lives", evSetup),
          h("p", { class: "wv-num" }, fmt(WVW.corner.vampireFaster), h("small", {}, ` of ${fmt(WVW.vampireFaster)}`)),
          h("p", { class: "wv-p" }, "Vampire's wins sit in the corner where ", h("b", {}, "both finish < 0.1 s"), ": start-up time, not search."),
          h("p", { class: "wv-p" }, "Beyond 0.1 s, ", h("b", { class: "z" }, `Z3 is faster ${WVW.beyond.z3Faster}×`), ", ", h("b", { class: "v" }, `Vampire ${WVW.beyond.vampireFaster}×`), "."),
          h("p", { class: "wv-cav" }, "Caveat: 6 vs 16 concurrent, start-up included; timing skews both ways.")),
        h("div", { class: "wv-panel" },
          h("p", { class: "wv-lbl" }, "where Vampire still wins", evWall),
          h("p", { class: "wv-num" }, String(WVW.vampireOnly), h("small", {}, " proofs Z3 never finds")),
          h("p", { class: "wv-p" }, "Not close: Z3 ", h("b", {}, "times out on 310"), ", gives up once. ", h("b", { class: "v" }, `${WVW.under1s} take Vampire < 1 s`), "."),
          h("p", { class: "wv-p" }, `${WVW.itpSeu} of the ${WVW.under1s} are ITP or SEU. ITP overall is a wash: ${WVW.itpZ3Only} Z3-only vs ${WVW.itpVampireOnly} Vampire-only.`),
          h("p", { class: "wv-fine" }, "All 311 are proofs (309 Theorem), not models.")),
        h("div", { class: "wv-panel" },
          h("p", { class: "wv-lbl" }, "why instantiation stalls", evProof),
          h("p", { class: "wv-rule wv-math" }, "∀x̄. φ  ⊢  φ[t̄/x̄]"),
          h("p", { class: "wv-p" }, "E-matching picks t̄ from ground terms: ", h("b", { class: "wv-math" }, "c, j(c), e, c·j(c)"), "."),
          h("p", { class: "wv-p" }, "Rung 2 needs ", h("b", { class: "v wv-math" }, "t = j(j(c))"), ": in no ground fact, it exists only after rung 1 rewrites."),
          h("p", { class: "wv-fine" }, "Z3 now proves ALG281^5 via bounded overlaps; ALG271–273^5 still time out. Investigated cases, not traces of all 311.")),
        h("div", { class: "wv-panel" },
          h("p", { class: "wv-lbl" }, "what is not a win either way", evExit4),
          h("p", { class: "wv-num n" }, String(WVW.exit4), h("small", {}, " HO + theory")),
          h("p", { class: "wv-p" }, "Vampire exits 4 on THF with ", h("b", { class: "wv-math" }, "$int / $real / $rat"), " or dependent types; ", h("b", { class: "z" }, `Z3 solves only ${WVW.exit4Z3}`), "."),
          h("p", { class: "wv-p" }, "Target the wall, not the stopwatch: ", h("b", { class: "v" }, `${WVW.under1s} sub-second proofs`), "."),
          h("p", { class: "wv-chip wv-math" }, "key: derive ", h("b", { class: "v" }, "j(j(c))"), ", don't guess it")),
      ];
      const read = h("div", { class: "wv-read", role: "group", "aria-live": "polite", "aria-label": "Speed and wall readout" }, ...panels);

      const take = h("p", { class: "wv-take" },
        "Vampire's speed lead is mostly start-up; its real lead is ", h("b", {}, `${WVW.vampireOnly} proofs`), " behind Z3's wall.");
      const cue = h("p", { class: "wv-cue" }, "");
      const CUES = ["Press → where the speed lead lives", "Press → where Vampire still wins", "Press → why Z3 cannot get there", "Press → what is not a win either way", "Next → what should next week's work target?"];
      const el = h("section", { class: "slide wv s0" },
        h("p", { class: "wv-kicker" }, "And where does Vampire still win?"),
        h("h2", {}, "Vampire's real lead: 311 proofs behind Z3's 5 s wall"),
        h("div", { class: "hz-pane", "aria-hidden": "true", style: "left:100px;top:236px;width:1710px;height:692px" }),
        plot, key, ladder, read, take,
        h("p", { class: "wv-src" }, "Source: HOZ3.md per-problem table · Z3Prover/z3@geoff 1cab5fb (2026-12-19), Z3 92be8aed6 vs Vampire 5.1.2 · TPTP v10.0.0 THF, 5 s"),
        cue);

      const ctl = stepper(4, {
        stillClass: "still",
        describe: [
          `The start-up corner (both under 0.1 s) is outlined: ${fmt(WVW.corner.vampireFaster)} of Vampire's ${fmt(WVW.vampireFaster)} faster solves are there. Beyond 0.1 s Z3 is faster ${WVW.beyond.z3Faster} times, Vampire ${WVW.beyond.vampireFaster}. Caveat: Vampire 6 concurrent vs Z3 16, times include start-up.`,
          `Peak: ${WVW.vampireOnly} Vampire-only proofs drop onto Z3's 5 s timeout wall; ${WVW.under1s} are under 1 s (filled), ${WVW.itpSeu} of them ITP or SEU. Shared dots fade. ITP is a wash: ${WVW.itpZ3Only} Z3-only vs ${WVW.itpVampireOnly} Vampire-only.`,
          "The scatter fades; a four-rung saturation ladder for ALG281^5 derives j(x)·(x·y) ≈ y, then j(j(x))·y ≈ x·y, then x·j(x) ≈ e, then ⊥. E-matching would need the instance t = j(j(c)), which no ground fact contains.",
          `Back to the wall. Not a win either way: Vampire exits 4 on ${WVW.exit4} HO + theory problems and Z3 solves ${WVW.exit4Z3}. Take-away and next question: what should next week's work target?`,
        ],
        onStep: (step, total, meta) => {
          el.classList.toggle("instant", !!(meta && (meta.instant || meta.direction < 0)) || D.reducedMotion());
          for (let k = 0; k <= total; k++) el.classList.toggle(`s${k}`, k === step);
          const down = step === 2 || step === 4;
          wdots.forEach((d, i) => {
            d.style.transform = down ? "none" : `translateY(${(PY1 - wallY(i) + 20).toFixed(1)}px)`;
            d.style.transitionDelay = step === 2 ? `${(i % 60) * 8}ms` : "0ms";
          });
          panels.forEach((p, i) => p.classList.toggle("on", i === step));
          take.classList.toggle("hid", step < total);
          cue.textContent = CUES[step];
        },
      });

      return {
        group: "versus",
        notes: "What: Speed scatter of the 2,079 shared solves: Vampire faster 1,448 vs Z3 621, but 1,213 of those are where both finish under 0.1 s; beyond that Z3 is faster 491 vs 235. Peak: 311 Vampire-only proofs sit on Z3's 5 s wall, 198 under 1 s. Ladder: saturation derives j(j(c)) that E-matching would have to guess.\nWhy: Answer where Vampire still wins, honestly: Vampire ran 6 concurrent vs Z3 16 and times include start-up; 363 HO+theory problems make Vampire exit 4 and Z3 solves 4, a win for neither; mechanisms come from investigated cases.\nWhen: Four presses: corner, wall (Peak), ladder, release; hand over to what next week's work should target.",
        el,
        ...ctl,
      };
    },
  });
})();
