// The reference shows these projected edges through select faces on each half.
export const brandProjections = `
  M232 569L384 657 M505 727L618 791 M735 857L792 890
  M1024 1024L1430 1257 M1543 1321L1816 1479
  M466 432L622 520 M741 590L821 637 M741 590L886 508
`

/** The two arms share a profile. Only the left lower wall is hatched in the drawing. */
function BrandArm({ mirrored = false }: { mirrored?: boolean }) {
  return <g transform={mirrored ? 'translate(2048 0) scale(-1 1)' : undefined}
    className={mirrored ? 'plate-mirror' : undefined}>
    <path className="plate-top" d="M384 657 622 520 741 590 505 727Z" />
    <path className="plate-face" d="M505 727 741 590V717L618 789V837L505 903Z" />
    <path className="plate-top" d="M505 903 618 837V968Z" />

    <path className="plate-top" d="M384 1110 514 1034 618 1094V1116L505 1180Z" />
    <path className="plate-face" d="M505 1180 618 1116V1254L505 1320Z" />
    <path className="plate-top" d="M505 1320 618 1254V1269L742 1341 644 1399Z" />
    <path className={mirrored ? 'plate-face' : 'plate-top'}
      d="M384 1110 505 1180V1320L644 1399V1539L384 1389Z" />
    <path className="plate-face" d="M644 1399 742 1341 776 1361V1463L644 1539Z" />
  </g>
}

export function BrandPlate() {
  return <g>
    {/* Upper arch, with its lower ends disappearing behind the main chevron. */}
    <path className="plate-top" d="M764 439 1024 289 1283 439 1161 510 1024 430 886 510Z" />
    <path className="plate-side" d="M764 439 886 510V634L764 705Z" />
    <path className="plate-face" d="M886 510 1024 430V554L886 634Z" />
    <path className="plate-side" d="M1024 430 1161 510V634L1024 554Z" />
    <path className="plate-face" d="M1161 510 1283 439V705L1161 634Z" />

    <BrandArm />
    <BrandArm mirrored />

    {/* Continuous outside walls leave a chevron-shaped opening at the foot. */}
    <path className="plate-side" d="M384 657 505 727V903L618 968V789L735 856V1218
      L1024 1386V1507L903 1437V1548L1024 1618V1759L776 1617V1361
      L618 1269V1094L384 958Z" />
    <path className="plate-face" d="M1664 657 1543 727V903L1430 968V789L1313 856V1101
      L1254 1136V1252L1024 1386V1507L1144 1437V1548L1024 1618V1759
      L1272 1617V1361L1430 1269V1094L1664 958Z" />
    <path className="plate-top" d="M903 1548 996 1492 1024 1507 1051 1492 1144 1548 1024 1618Z" />

    <path className="plate-top" d="M618 789 1024 554 1430 789 1313 856 1024 689 735 856Z" />
    <path className="plate-face" d="M735 856 1024 689 1313 856V1101L1254 1136V1252
      L1024 1386 735 1218Z" />
    <path className="plate-line" d="M1024 689V888" />

    {/* Shelves and short returns visible inside the well, around the solid core. */}
    <path className="plate-top" d="M1196 1050 1209 1042 1313 1101 1254 1136 1196 1102Z" />
    <path className="plate-side" d="M1196 1102 1254 1136V1252L1196 1218Z" />
    <path className="plate-top" d="M735 1218 851 1151V1211L907 1243V1318Z" />
    <path className="plate-top" d="M1140 1243 1196 1211V1218L1254 1252 1140 1318Z" />
    <path className="plate-face" d="M851 1049 907 1082V1193L948 1217 907 1243 851 1211Z" />
    <path className="plate-face" d="M1196 1049 1140 1082V1193L1099 1217 1140 1243 1196 1211Z" />
    <path className="plate-top" d="M907 1318 1014 1256 1024 1261 1034 1256 1140 1318 1024 1386Z" />

    <path className="plate-top" d="M792 891 911 822 1024 888 1136 822 1255 891 1024 1024Z" />
    <path className="plate-side" d="M792 891 1024 1024V1261L907 1193V1082L792 1015Z" />
    <path className="plate-face" d="M1255 891 1024 1024V1261L1140 1193V1082L1255 1015Z" />
  </g>
}
