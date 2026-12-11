export const productProjections = `
  M232 569L384 657 M514 730L532 740 M569 762L611 786 M740 860L757 870
  M793 891L811 901 M1033 1028L1176 1110 M1200 1125L1239 1147
  M1271 1165L1399 1239 M1430 1257L1444 1265 M1480 1286L1512 1304 M1587 1347L1816 1480
  M466 432L622 520 M808 629L846 652 M748 587L825 543
`

type Surface = 'plate-top' | 'plate-face' | 'plate-side'

function PairedFace({ surface, points }: { surface: Surface, points: string }) {
  return <>
    <polygon className={surface} points={points} />
    <polygon className={`${surface} plate-mirror`} points={points} transform="translate(2048 0) scale(-1 1)" />
  </>
}

function UpperCap() {
  return <g>
    <PairedFace surface="plate-side" points="804,512 851,538 851,597 804,624" />
    <PairedFace surface="plate-face" points="765,438 860,493 860,542 804,512 804,624 765,601" />
    <PairedFace surface="plate-side" points="860,493 1024,398 1024,447 860,542" />
    <polygon className="plate-top" points="765,438 1024,288 1283,438 1188,493 1024,398 860,493" />
  </g>
}

function OuterBrackets() {
  return <g>
    {/* Upper jaws, including the two square cuts on the inboard edge. */}
    <PairedFace surface="plate-side" points="546,652 620,610 620,660 593,678" />
    <PairedFace surface="plate-face" points="620,610 663,635 663,684 620,660" />
    <PairedFace surface="plate-side" points="663,635 741,590 741,640 663,684" />
    <PairedFace surface="plate-side" points="505,726 593,678 593,724 546,750 546,826 505,850" />
    <PairedFace surface="plate-face" points="384,658 505,726 505,850 461,824 461,904 505,930 505,1030 384,958" />
    <PairedFace surface="plate-side" points="461,824 505,850 505,881 461,904" />
    <PairedFace surface="plate-face" points="461,904 505,881 546,905 505,930" />
    <PairedFace surface="plate-face" points="546,905 592,938 546,963" />
    <PairedFace surface="plate-side" points="505,930 546,905 546,963 592,938 592,983 505,1030" />
    <PairedFace surface="plate-top" points="384,658 622,519 741,590 663,635 620,610 546,652 593,678 505,726" />

    {/* Lower jaws have a continuous hatched L-face and a stepped foot. */}
    <PairedFace surface="plate-side" points="469,1113 556,1062 556,1112 515,1137" />
    <PairedFace surface="plate-top" points="384,1112 505,1035 556,1062 469,1113 515,1137 475,1162" />
    <PairedFace surface="plate-side" points="475,1162 515,1137 515,1316 475,1338" />
    <PairedFace surface="plate-face" points="475,1338 515,1316 688,1417 645,1440" />
    <PairedFace surface="plate-side" points="645,1440 688,1417 688,1466 766,1423 766,1476 645,1540" />
    <PairedFace surface="plate-face" points="688,1417 724,1397 766,1423 688,1466" />
    <PairedFace surface="plate-top" points="384,1112 475,1162 475,1338 645,1440 645,1540 384,1388" />
  </g>
}

function InnerBrackets() {
  return <g>
    <PairedFace surface="plate-side" points="780,773 807,756 807,789" />
    <PairedFace surface="plate-side" points="733,856 832,799 832,846 770,882 770,933 733,955" />
    <PairedFace surface="plate-side" points="677,923 706,940 706,978 677,993" />
    <PairedFace surface="plate-face" points="619,790 733,856 733,955 677,923 677,993 619,960" />
    <PairedFace surface="plate-top" points="619,790 742,718 807,756 780,773 832,799 733,856" />

    {/* Angled rails behind the lowermost fasteners. */}
    <PairedFace surface="plate-top" points="619,1038 660,1013 762,1073 721,1096" />
    <PairedFace surface="plate-side" points="721,1096 762,1073 762,1119 721,1143" />
    <PairedFace surface="plate-top" points="721,1143 762,1119 816,1221 776,1244" />
    <PairedFace surface="plate-top" points="776,1244 816,1221 858,1245 818,1268" />
    <PairedFace surface="plate-side" points="818,1268 858,1245 858,1364 818,1385" />
    <PairedFace surface="plate-face" points="619,1038 721,1096 721,1143 776,1244 818,1268 818,1385 619,1270" />
  </g>
}

function BoredPlate() {
  return <g>
    <PairedFace surface="plate-face" points="808,681 953,764 953,806 808,724" />
    <PairedFace surface="plate-side" points="953,764 1024,738 1024,778 953,806" />
    <polygon className="plate-top" points="808,681 1024,556 1240,681 1095,764 1024,738 953,764" />
    <PairedFace surface="plate-side" points="937,608 984,640 984,702 937,671" />
    <polygon className="plate-face" points="984,640 1064,640 1064,702 984,702" />
    <polygon className="plate-top" points="937,572 987,541 1061,541 1111,572 1111,608 1064,640 984,640 937,608" />
    <ellipse className="plate-face" cx="1024" cy="591" rx="48" ry="28" />
  </g>
}

function CenterBlocks() {
  return <g>
    <PairedFace surface="plate-face" points="818,906 1024,1024 1024,1283 925,1225 925,1072 818,1010" />
    <polygon className="plate-top" points="818,906 925,845 925,901 1003,944 1045,944 1123,901 1123,845 1230,906 1024,1024" />

    <PairedFace surface="plate-side" points="905,1390 938,1372 938,1410" />
    <PairedFace surface="plate-face" points="905,1314 1024,1383 1024,1509 905,1439 905,1390 938,1410 938,1372 905,1353" />
    <polygon className="plate-top" points="905,1314 947,1289 1024,1334 1101,1289 1143,1314 1024,1383" />

    <PairedFace surface="plate-face" points="776,1479 857,1525 857,1576 935,1622 935,1569 1024,1618 1024,1760 776,1618" />
    <PairedFace surface="plate-top" points="776,1479 819,1454 899,1500 857,1525" />
    <PairedFace surface="plate-side" points="857,1525 899,1500 899,1553 857,1576" />
    <PairedFace surface="plate-top" points="857,1576 899,1553 935,1569 935,1622" />
    <polygon className="plate-top" points="935,1569 975,1543 1024,1572 1073,1543 1113,1569 1024,1618" />
  </g>
}

function Fasteners() {
  return <g>
    {/* Inner fastener with an oblique through-bore. */}
    <polygon className="plate-side" points="794,1068 883,1016 901,1025 842,1057" />
    <polygon className="plate-face" points="842,1057 901,1025 939,1064 967,1128 908,1161 882,1102" />
    <polygon className="plate-side" points="908,1161 967,1128 957,1173 885,1215" />
    <polygon className="plate-face" points="794,1068 842,1057 882,1102 908,1161 885,1215 832,1195 794,1134" />
    <ellipse className="plate-side" cx="847" cy="1135" rx="27" ry="49" transform="rotate(-26 847 1135)" />
    <path className="plate-line" d="M850 1093 Q843 1121 878 1155" />

    {/* Outer fastener with a recessed hex socket. */}
    <polygon className="plate-side" points="569,1195 638,1154 683,1158 628,1190" />
    <polygon className="plate-face" points="628,1190 683,1158 733,1228 679,1260" />
    <polygon className="plate-side" points="679,1260 733,1228 733,1300 679,1331" />
    <polygon className="plate-face" points="569,1195 628,1190 679,1260 679,1331 624,1340 569,1275" />
    <polygon className="plate-side" points="593,1224 628,1220 656,1254 656,1300 624,1308 593,1272" />
    <path className="plate-line" d="M628 1220V1251L593 1272 M628 1251L656 1280" />
  </g>
}

export function ProductPlate() {
  return <g>
    <UpperCap />
    <OuterBrackets />
    <InnerBrackets />
    <BoredPlate />
    <path className="plate-seat-guide" d="M935 824L955 838 1024 811 1093 838 1113 824" />
    <CenterBlocks />
    <Fasteners />
    <g transform="translate(2048 0) scale(-1 1)"><Fasteners /></g>
  </g>
}
