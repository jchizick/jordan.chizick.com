export const fieldProjections = `
  M232 569L384 657 M515 731L559 756 M596 777L611 786 M741 861L785 886
  M916 962L961 988 M1033 1028L1074 1052 M1147 1094L1213 1132
  M1250 1154L1325 1198 M1341 1206L1460 1274 M1554 1329L1816 1480
  M466 432L622 520 M741 590L821 637 M741 590L886 508
`

function FieldFlank() {
  return <>
    {/* Rear stepped arm and the small shelf inside its opening. */}
    <path className="plate-side" d="M384 658 505 727V1029L384 957Z" />
    <path className="plate-face" d="M505 727 741 589V674L567 773V922L619 892V963L505 1029Z" />
    <path className="plate-top" d="m384 658 238-138 119 69-236 138Z" />
    <path className="plate-top" d="m567 838 52 30v24l-52 30Z" />

    {/* Lower arm, its recessed ledge and the stepped seat in front. */}
    <path className="plate-side" d="M384 1111 505 1179V1318L645 1400V1538L384 1388Z" />
    <path className="plate-face" d="M505 1318V1179L734 1046" />
    <path className="plate-top" d="m384 1111 235-135 115 70-229 133Z" />
    <path className="plate-top" d="m505 1318 73-41 139 81-72 42Z" />
    <path className="plate-face" d="m645 1400 96-55v138l-96 55Z" />
    <path className="plate-side" d="m578 1223 64-39v132l-64-39Z" />

    <path className="plate-side" d="m651 1168 166 95v130l-77-48-23 13-75-42v-132l9 5Z" />
    <path className="plate-face" d="m817 1263 92-54v70l-31 19v60l-61 35Z" />
    <path className="plate-top" d="M651 1168 749 1110 786 1131 782 1136 909 1209 817 1263Z" />

    {/* Exposed edges of the nested bridges and the bearing below them. */}
    <path className="plate-side" d="M764 705V438L880 506V637" />
    <path className="plate-face" d="M880 637V506L1024 423V555" />
    <path className="plate-side" d="m618 790 116 67v190l-116-70Z" />
    <path className="plate-face" d="M734 1047V857L1024 690V759L792 891V1023" />
    <path className="plate-side" d="M832 1046 908 1090 964 1059V1149L908 1182 832 1138Z" />
    <path className="plate-line" d="m782 1136 50-32" />

    <path className="plate-side" d="m792 891 116 65v134l-116-67Z" />
    <path className="plate-face" d="M908 1090V956L1024 889V956L963 991V1059Z" />
  </>
}

export function FieldPlate() {
  return <>
    <FieldFlank />
    <g className="plate-mirror" transform="translate(2048 0) scale(-1 1)">
      <FieldFlank />
    </g>

    {/* Each bridge has one continuous hatched top across the centerline. */}
    <path className="plate-top" d="M764 438 1024 289 1284 438 1168 506 1024 423 880 506Z" />
    <path className="plate-top" d="M618 790 1024 555 1430 790 1314 857 1024 690 734 857Z" />
    <path className="plate-top" d="M792 891 1024 759 1256 891 1140 956 1024 889 908 956Z" />

    {/* Central block cradled by the projecting front sill. */}
    <path className="plate-side" d="m878 1298 146 84v130l-146-84Z" />
    <path className="plate-face" d="m1024 1382 146-84v130l-146 84Z" />
    <path className="plate-top" d="m878 1298 146-84 146 84-146 84Z" />
    <path className="plate-side" d="m764 1469 260 149v141l-260-149Z" />
    <path className="plate-face" d="m1024 1618 260-149v141l-260 149Z" />
    <path className="plate-top" d="M764 1469 855 1416 1024 1512 1193 1416 1284 1469 1024 1618Z" />

    {/* Square pin with its slightly wider head. */}
    <path className="plate-side" d="m966 1059 58 35v169l-58-34Z" />
    <path className="plate-face" d="m1024 1094 58-35v170l-58 34Z" />
    <path className="plate-side" d="m963 991 61 35v68l-61-35Z" />
    <path className="plate-face" d="m1024 1026 61-35v68l-61 35Z" />
    <path className="plate-face" d="m963 991 61-35 61 35-61 35Z" />
  </>
}
