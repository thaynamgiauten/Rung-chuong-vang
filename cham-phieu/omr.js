/* Bộ đọc phiếu – chạy trong Web Worker */
const TPL = {"sbd":[[[962.5,214.5],[988.5,213.5],[1017.5,212.5],[1044.5,210.5],[1070.5,209.5],[1096.5,207.5],[1123.5,206.5],[1150.5,206.5]],[[962.5,250.5],[991.5,249.5],[1017.5,247.5],[1046.5,247.5],[1071.5,245.5],[1097.5,243.5],[1124.5,243.5],[1151.5,242.5]],[[963.5,284.5],[993.5,285.5],[1019.5,283.5],[1044.5,283.5],[1072.5,281.5],[1099.5,280.5],[1125.5,281.5],[1153.5,278.5]],[[965.5,320.5],[994.5,318.5],[1020.5,318.5],[1048.5,318.5],[1074.5,316.5],[1100.5,318.5],[1127.5,315.5],[1154.5,315.5]],[[965.5,354.5],[995.5,356.5],[1022.5,354.5],[1049.5,353.5],[1077.5,353.5],[1100.5,352.5],[1131.5,352.5],[1156.5,348.5]],[[969.5,388.5],[996.5,390.5],[1023.5,389.5],[1050.5,391.5],[1077.5,389.5],[1105.5,387.5],[1131.5,386.5],[1159.5,386.5]],[[969.5,426.5],[998.5,427.5],[1025.5,427.5],[1052.5,425.5],[1079.5,424.5],[1104.5,424.5],[1133.5,424.5],[1160.5,423.5]],[[969.5,461.5],[999.5,462.5],[1028.5,461.5],[1054.5,461.5],[1080.5,461.5],[1109.5,461.5],[1135.5,461.5],[1162.5,461.5]],[[971.5,499.5],[999.5,500.5],[1028.5,496.5],[1055.5,498.5],[1083.5,497.5],[1111.5,498.5],[1137.5,495.5],[1166.5,497.5]],[[972.5,537.5],[1000.5,537.5],[1031.5,536.5],[1057.5,535.5],[1084.5,534.5],[1113.5,535.5],[1138.5,533.5],[1168.5,535.5]]],"made":[[[1218.5,201.5],[1246.5,198.5],[1272.5,199.5],[1299.5,197.5]],[[1218.5,239.5],[1246.5,237.5],[1273.5,237.5],[1300.5,233.5]],[[1220.5,275.5],[1246.5,275.5],[1275.5,272.5],[1303.5,272.5]],[[1222.5,312.5],[1249.5,313.5],[1276.5,308.5],[1303.5,308.5]],[[1224.5,349.5],[1251.5,350.5],[1278.5,347.5],[1305.5,345.5]],[[1226.5,388.5],[1253.5,385.5],[1280.5,385.5],[1307.5,385.5]],[[1228.5,423.5],[1255.5,425.5],[1284.5,422.5],[1309.5,421.5]],[[1230.5,458.5],[1260.5,459.5],[1285.5,458.5],[1312.5,459.5]],[[1233.5,495.5],[1262.5,496.5],[1286.5,496.5],[1314.5,495.5]],[[1234.5,535.5],[1263.5,532.5],[1290.5,533.5],[1317.5,532.5]]],"p1_0":[[[179.5,722.5],[242.5,724.5],[305.5,723.5],[366.5,725.5]],[[179.5,754.5],[239.5,753.5],[302.5,752.5],[363.5,754.5]],[[177.5,786.5],[239.5,784.5],[302.5,785.5],[362.5,785.5]],[[174.5,815.5],[238.5,816.5],[299.5,814.5],[362.5,815.5]],[[172.5,846.5],[235.5,845.5],[298.5,847.5],[360.5,846.5]],[[169.5,878.5],[232.5,879.5],[295.5,879.5],[359.5,879.5]],[[168.5,910.5],[232.5,909.5],[294.5,910.5],[357.5,910.5]],[[165.5,940.5],[228.5,942.5],[295.5,941.5],[357.5,939.5]],[[164.5,971.5],[228.5,973.5],[293.5,973.5],[355.5,973.5]],[[161.5,1006.5],[225.5,1005.5],[292.5,1005.5],[356.5,1005.5]]],"p1_1":[[[490.5,724.5],[549.5,727.5],[610.5,726.5],[671.5,725.5]],[[489.5,755.5],[548.5,754.5],[611.5,755.5],[671.5,755.5]],[[487.5,785.5],[549.5,785.5],[610.5,785.5],[671.5,786.5]],[[487.5,815.5],[549.5,815.5],[610.5,816.5],[671.5,816.5]],[[486.5,846.5],[550.5,846.5],[609.5,847.5],[671.5,847.5]],[[486.5,879.5],[548.5,879.5],[610.5,880.5],[671.5,879.5]],[[484.5,911.5],[547.5,910.5],[608.5,909.5],[671.5,910.5]],[[484.5,940.5],[546.5,941.5],[609.5,941.5],[670.5,941.5]],[[484.5,972.5],[546.5,973.5],[609.5,972.5],[670.5,972.5]],[[483.5,1005.5],[545.5,1005.5],[607.5,1006.5],[671.5,1004.5]]],"p1_2":[[[793.5,726.5],[854.5,727.5],[916.5,726.5],[976.5,725.5]],[[794.5,755.5],[856.5,754.5],[916.5,756.5],[978.5,756.5]],[[794.5,786.5],[857.5,785.5],[917.5,786.5],[978.5,786.5]],[[794.5,817.5],[856.5,817.5],[918.5,816.5],[979.5,814.5]],[[794.5,847.5],[857.5,847.5],[918.5,847.5],[979.5,846.5]],[[794.5,879.5],[858.5,879.5],[919.5,879.5],[980.5,879.5]],[[794.5,910.5],[856.5,909.5],[920.5,910.5],[982.5,911.5]],[[796.5,940.5],[859.5,941.5],[920.5,941.5],[982.5,941.5]],[[795.5,972.5],[858.5,972.5],[921.5,972.5],[983.5,973.5]],[[794.5,1004.5],[858.5,1004.5],[921.5,1002.5],[984.5,1004.5]]],"p1_3":[[[1099.5,724.5],[1161.5,723.5],[1223.5,723.5],[1281.5,724.5]],[[1100.5,754.5],[1163.5,753.5],[1224.5,752.5],[1283.5,752.5]],[[1102.5,785.5],[1163.5,784.5],[1226.5,783.5],[1286.5,782.5]],[[1102.5,814.5],[1165.5,815.5],[1228.5,814.5],[1287.5,813.5]],[[1105.5,845.5],[1168.5,844.5],[1230.5,844.5],[1289.5,844.5]],[[1106.5,878.5],[1168.5,877.5],[1232.5,877.5],[1291.5,876.5]],[[1106.5,911.5],[1171.5,909.5],[1234.5,908.5],[1294.5,908.5]],[[1108.5,939.5],[1171.5,940.5],[1235.5,939.5],[1297.5,940.5]],[[1109.5,971.5],[1173.5,972.5],[1238.5,972.5],[1299.5,971.5]],[[1111.5,1003.5],[1175.5,1003.5],[1239.5,1002.5],[1300.5,1003.5]]],"p2_0":[[[151.5,1186.5],[217.5,1186.5]],[[152.5,1220.5],[215.5,1221.5]],[[151.5,1254.5],[215.5,1256.5]],[[150.5,1287.5],[216.5,1287.5]]],"p2_1":[[[285.5,1188.5],[348.5,1186.5]],[[283.5,1220.5],[346.5,1219.5]],[[282.5,1254.5],[346.5,1252.5]],[[282.5,1288.5],[347.5,1288.5]]],"p2_2":[[[480.5,1186.5],[541.5,1185.5]],[[479.5,1219.5],[542.5,1217.5]],[[477.5,1254.5],[542.5,1253.5]],[[476.5,1286.5],[543.5,1287.5]]],"p2_3":[[[608.5,1184.5],[671.5,1182.5]],[[606.5,1219.5],[671.5,1216.5]],[[606.5,1251.5],[671.5,1251.5]],[[606.5,1285.5],[672.5,1284.5]]],"p2_4":[[[796.5,1183.5],[862.5,1183.5]],[[798.5,1217.5],[863.5,1218.5]],[[798.5,1250.5],[863.5,1250.5]],[[798.5,1284.5],[862.5,1284.5]]],"p2_5":[[[930.5,1183.5],[993.5,1183.5]],[[928.5,1216.5],[995.5,1218.5]],[[931.5,1249.5],[996.5,1251.5]],[[931.5,1285.5],[996.5,1285.5]]],"p2_6":[[[1122.5,1182.5],[1186.5,1183.5]],[[1123.5,1218.5],[1189.5,1218.5]],[[1125.5,1250.5],[1190.5,1251.5]],[[1127.5,1284.5],[1193.5,1285.5]]],"p2_7":[[[1250.5,1182.5],[1314.5,1183.5]],[[1253.5,1217.5],[1316.5,1216.5]],[[1256.5,1251.5],[1319.5,1251.5]],[[1256.5,1285.5],[1320.5,1286.5]]],"p3_0":{"minus":[142.5,1485.5],"comma":[[186.5,1519.5],[229.5,1520.5]],"digits":[[[144.5,1555.5],[189.5,1555.5],[234.5,1556.5],[276.5,1557.5]],[[144.5,1587.5],[188.5,1588.5],[231.5,1588.5],[277.5,1590.5]],[[146.5,1621.5],[189.5,1622.5],[233.5,1622.5],[280.5,1623.5]],[[146.5,1653.5],[192.5,1656.5],[236.5,1658.5],[279.5,1658.5]],[[151.5,1686.5],[193.5,1688.5],[235.5,1689.5],[280.5,1688.5]],[[151.5,1717.5],[193.5,1718.5],[237.5,1719.5],[281.5,1721.5]],[[153.5,1750.5],[195.5,1749.5],[238.5,1752.5],[282.5,1753.5]],[[156.5,1779.5],[198.5,1781.5],[240.5,1781.5],[285.5,1782.5]],[[157.5,1812.5],[199.5,1811.5],[243.5,1813.5],[284.5,1814.5]],[[159.5,1842.5],[203.5,1844.5],[245.5,1844.5],[289.5,1846.5]]]},"p3_1":{"minus":[347.5,1489.5],"comma":[[390.5,1522.5],[434.5,1522.5]],"digits":[[[347.5,1556.5],[390.5,1558.5],[436.5,1559.5],[481.5,1561.5]],[[349.5,1590.5],[393.5,1591.5],[435.5,1592.5],[481.5,1592.5]],[[349.5,1625.5],[393.5,1626.5],[436.5,1626.5],[482.5,1627.5]],[[351.5,1659.5],[393.5,1658.5],[438.5,1660.5],[483.5,1661.5]],[[351.5,1691.5],[395.5,1691.5],[439.5,1691.5],[483.5,1694.5]],[[352.5,1722.5],[396.5,1722.5],[440.5,1724.5],[484.5,1724.5]],[[354.5,1755.5],[396.5,1756.5],[441.5,1757.5],[485.5,1757.5]],[[356.5,1784.5],[398.5,1786.5],[441.5,1787.5],[487.5,1789.5]],[[356.5,1817.5],[399.5,1819.5],[444.5,1821.5],[487.5,1821.5]],[[358.5,1850.5],[401.5,1852.5],[446.5,1851.5],[489.5,1852.5]]]},"p3_2":{"minus":[552.5,1489.5],"comma":[[597.5,1523.5],[642.5,1523.5]],"digits":[[[552.5,1560.5],[597.5,1560.5],[641.5,1560.5],[688.5,1562.5]],[[553.5,1594.5],[598.5,1593.5],[642.5,1592.5],[688.5,1594.5]],[[554.5,1626.5],[600.5,1628.5],[642.5,1629.5],[688.5,1630.5]],[[553.5,1662.5],[598.5,1662.5],[643.5,1663.5],[689.5,1664.5]],[[555.5,1694.5],[601.5,1694.5],[644.5,1695.5],[687.5,1697.5]],[[556.5,1726.5],[600.5,1726.5],[645.5,1726.5],[690.5,1727.5]],[[557.5,1760.5],[599.5,1761.5],[646.5,1762.5],[691.5,1762.5]],[[558.5,1791.5],[600.5,1790.5],[645.5,1793.5],[690.5,1795.5]],[[557.5,1823.5],[602.5,1824.5],[645.5,1824.5],[691.5,1825.5]],[[560.5,1855.5],[603.5,1855.5],[648.5,1855.5],[691.5,1859.5]]]},"p3_3":{"minus":[762.5,1490.5],"comma":[[810.5,1524.5],[853.5,1524.5]],"digits":[[[762.5,1562.5],[808.5,1562.5],[856.5,1562.5],[901.5,1563.5]],[[763.5,1596.5],[809.5,1596.5],[855.5,1595.5],[900.5,1596.5]],[[763.5,1628.5],[810.5,1630.5],[855.5,1630.5],[901.5,1630.5]],[[762.5,1664.5],[810.5,1667.5],[855.5,1666.5],[900.5,1665.5]],[[763.5,1697.5],[810.5,1698.5],[854.5,1697.5],[901.5,1698.5]],[[762.5,1730.5],[810.5,1728.5],[855.5,1730.5],[901.5,1730.5]],[[763.5,1763.5],[809.5,1764.5],[855.5,1762.5],[900.5,1765.5]],[[762.5,1795.5],[810.5,1794.5],[856.5,1794.5],[902.5,1796.5]],[[763.5,1827.5],[810.5,1827.5],[854.5,1828.5],[899.5,1827.5]],[[763.5,1858.5],[810.5,1860.5],[855.5,1860.5],[899.5,1860.5]]]},"p3_4":{"minus":[975.5,1489.5],"comma":[[1022.5,1524.5],[1067.5,1524.5]],"digits":[[[976.5,1562.5],[1021.5,1561.5],[1065.5,1563.5],[1113.5,1562.5]],[[976.5,1596.5],[1022.5,1596.5],[1067.5,1596.5],[1112.5,1594.5]],[[977.5,1631.5],[1022.5,1631.5],[1065.5,1630.5],[1111.5,1630.5]],[[976.5,1666.5],[1020.5,1667.5],[1067.5,1666.5],[1112.5,1665.5]],[[974.5,1699.5],[1020.5,1700.5],[1065.5,1699.5],[1111.5,1698.5]],[[975.5,1732.5],[1022.5,1731.5],[1064.5,1730.5],[1110.5,1731.5]],[[975.5,1767.5],[1019.5,1764.5],[1065.5,1764.5],[1110.5,1765.5]],[[974.5,1796.5],[1019.5,1795.5],[1063.5,1797.5],[1109.5,1797.5]],[[973.5,1829.5],[1019.5,1830.5],[1064.5,1829.5],[1109.5,1831.5]],[[972.5,1861.5],[1018.5,1862.5],[1063.5,1862.5],[1107.5,1864.5]]]},"p3_5":{"minus":[1185.5,1490.5],"comma":[[1230.5,1523.5],[1274.5,1522.5]],"digits":[[[1185.5,1562.5],[1230.5,1562.5],[1275.5,1560.5],[1319.5,1559.5]],[[1184.5,1595.5],[1230.5,1594.5],[1275.5,1593.5],[1319.5,1592.5]],[[1185.5,1631.5],[1230.5,1630.5],[1276.5,1630.5],[1319.5,1628.5]],[[1185.5,1665.5],[1229.5,1666.5],[1275.5,1667.5],[1319.5,1665.5]],[[1184.5,1699.5],[1228.5,1698.5],[1275.5,1699.5],[1319.5,1698.5]],[[1184.5,1730.5],[1227.5,1731.5],[1275.5,1731.5],[1318.5,1731.5]],[[1182.5,1763.5],[1228.5,1765.5],[1274.5,1765.5],[1318.5,1766.5]],[[1182.5,1795.5],[1227.5,1798.5],[1272.5,1798.5],[1316.5,1798.5]],[[1182.5,1830.5],[1227.5,1831.5],[1272.5,1831.5],[1315.5,1831.5]],[[1181.5,1864.5],[1227.5,1864.5],[1271.5,1865.5],[1315.5,1865.5]]]},"markers":[[103,59],[932,91],[1330,63],[1191,369],[1203,553],[76,588],[939,592],[1357,587],[414,676],[718,679],[1023,678],[403,1037],[719,1036],[1036,1035],[400,1091],[719,1090],[1037,1089],[394,1320],[719,1318],[1046,1318],[302,1350],[510,1348],[928,1347],[1137,1347],[320,1908],[520,1915],[721,1920],[929,1924],[1135,1926],[65,1943],[1405,1975]],"corners":[0,2,30,29],"size":[1512,2016]};
TPL.ten='mẫu cũ'; TPL.name=[540,375,945,462];
/* Mẫu phiếu QM 2025 – CV 1239: các ô xếp thành lưới đều nên sinh toạ độ bằng công thức */
const TPL2 = (() => {
  const grid=(x0,dx,nx,y0,dy,ny)=>Array.from({length:ny},(_,r)=>Array.from({length:nx},(_,c)=>[x0+dx*c, y0+dy*r]));
  const T={ten:'QM 2025 – CV 1239', name:[604,345,1000,410], size:[1500,2000],
    sbd:grid(1034.1,26,8,222.2,37.25,10), made:grid(1303.8,25.55,4,222.2,37.25,10)};
  for(let b=0;b<4;b++) T['p1_'+b]=grid(177.7+325*b,67.6,4,730.6,31.55,10);
  for(let b=0;b<8;b++) T['p2_'+b]=grid(177.5+325*(b>>1)+135.4*(b%2),67.7,2,1201.1,31.6,4);
  for(let b=0;b<6;b++){ const x=177.2+216.6*b;
    T['p3_'+b]={minus:[x,1489], comma:[[x+31.4,1521],[x+62.9,1521]], digits:grid(x,31.5,4,1553.3,31.75,10)}; }
  const X=u=>100+1300*u, row=(us,y)=>us.map(u=>[X(u),y]);
  T.markers=[[100.7,60],[1399.3,60],[1399.3,1900],[100.7,1900],
    [993.9,178.9],[1265.8,177.2],[993.1,605.7],[1266,605.4],
    ...row([0,1/4,1/2,1],640.9), ...row([0,1/4,1/2,3/4,1],1073.3),
    ...row([0,1/6,1/4,1/3,1/2,2/3,3/4,5/6,1],1345.2), ...row([1/6,1/3,1/2,2/3,5/6],1900)];
  T.corners=[0,1,2,3];
  return T;
})();
const TPLS=[TPL,TPL2];
/* ===== OMR: đọc phiếu trả lời từ ảnh xám ===== */
/* Đọc 4 chữ số mã đề viết tay phía trên ô tô (mạng nơ-ron nhỏ, chạy ngay trên máy) */
const HW=(()=>{
  const [S,Hn,B]=[5.3437714086612687e-05, 48, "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"], N=12;
  const s=atob(B), w=new Float32Array(s.length/2); for(let i=0;i<w.length;i++){ let v=s.charCodeAt(2*i)|s.charCodeAt(2*i+1)<<8; if(v>32767) v-=65536; w[i]=v*S; }
  const nI=N*N,b1=nI*Hn,w2=b1+Hn,b2=w2+Hn*10;
  const net=x=>{ const h=new Float32Array(Hn),o=new Float32Array(10); for(let j=0;j<Hn;j++){ let t=w[b1+j]; for(let i=0;i<nI;i++) t+=x[i]*w[i*Hn+j]; h[j]=t>0?t:0; }
    let m=-1e9; for(let k=0;k<10;k++){ let t=w[b2+k]; for(let j=0;j<Hn;j++) t+=h[j]*w[w2+j*10+k]; o[k]=t; if(t>m) m=t; } let z=0; for(let k=0;k<10;k++) z+=o[k]=Math.exp(o[k]-m); return Array.from(o,v=>v/z); };
  // get(x,y): độ sáng tại toạ độ mẫu
  return get=>{
    const X=[1288.8,1314.6,1340.3,1366.1,1391.7],Y0=134.7,Y1=170.5; let best=-1e9,ox=0,oy=0;
    for(let dy=-5;dy<=5;dy++) for(let dx=-5;dx<=5;dx++){ let t=0; for(const x of X) for(let y=Y0+3;y<Y1;y+=4) t-=get(x+dx,y+dy); for(let x=X[0]+3;x<X[4];x+=5) t-=(get(x+dx,Y0+dy)+get(x+dx,Y1+dy)); t-=(dx*dx+dy*dy)*2; if(t>best){ best=t; ox=dx; oy=dy; } }
    const q=.5,out=[];
    for(let c=0;c<4;c++){
      const x0=X[c]+ox+1.8,y0=Y0+oy+1.8,w0=Math.floor((X[c+1]-X[c]-3.6)/q)+1,h0=Math.floor((Y1-Y0-3.6)/q)+1; let a=new Float32Array(w0*h0);
      for(let y=0;y<h0;y++) for(let x=0;x<w0;x++) a[y*w0+x]=get(x0+x*q,y0+y*q);
      const bg=Array.from(a).sort((m,n)=>m-n)[Math.floor(a.length*.75)]||1; let mx=0; for(let i=0;i<a.length;i++){ a[i]=Math.max(0,1-a[i]/bg-.05); if(a[i]>mx) mx=a[i]; }
      if(mx<.1){ out.push(null); continue; }
      // bỏ vụn và viền khung sót lại
      const lab=new Int32Array(a.length),st=[]; let L=0; const C=[];
      for(let i=0;i<a.length;i++){ if(lab[i]||a[i]<=mx*.35) continue; L++; lab[i]=L; st.push(i); const o={L,n:0,x0:1e9,x1:0,y0:1e9,y1:0};
        while(st.length){ const p=st.pop(),x=p%w0,y=(p-x)/w0; o.n++; o.x0=Math.min(o.x0,x); o.x1=Math.max(o.x1,x); o.y0=Math.min(o.y0,y); o.y1=Math.max(o.y1,y);
          for(let v=-1;v<2;v++) for(let u=-1;u<2;u++){ const X2=x+u,Y2=y+v; if(X2<0||Y2<0||X2>=w0||Y2>=h0) continue; const r=Y2*w0+X2; if(!lab[r]&&a[r]>mx*.35){ lab[r]=L; st.push(r); } } }
        const edge=(o.x1<5||o.x0>w0-6||o.y1<5||o.y0>h0-6); if(!edge) C.push(o); }
      if(!C.length){ out.push(null); continue; }
      const big=Math.max(...C.map(o=>o.n)), K=C.filter(o=>o.n>=big*.15), u0=Math.min(...K.map(o=>o.x0)),u1=Math.max(...K.map(o=>o.x1)),v0=Math.min(...K.map(o=>o.y0)),v1=Math.max(...K.map(o=>o.y1));
      const bw=u1-u0+1,bh=v1-v0+1; if(bh<14){ out.push(null); continue; }
      const sc=N/Math.max(bw,bh),nw=Math.max(1,Math.round(bw*sc)),nh=Math.max(1,Math.round(bh*sc)),px=(N-nw)>>1,py=(N-nh)>>1,z=new Float32Array(N*N); let zm=1e-6;
      for(let y=0;y<nh;y++) for(let x=0;x<nw;x++){ let t=0,n=0; const xa=u0+x*bw/nw,xb=u0+(x+1)*bw/nw,ya=v0+y*bh/nh,yb=v0+(y+1)*bh/nh;
        for(let j=Math.floor(ya);j<yb;j++) for(let i=Math.floor(xa);i<xb;i++){ const e=(Math.min(i+1,xb)-Math.max(i,xa))*(Math.min(j+1,yb)-Math.max(j,ya)); t+=a[j*w0+i]*e; n+=e; } const v=t/n; z[(py+y)*N+px+x]=v; if(v>zm) zm=v; }
      for(let i=0;i<z.length;i++) z[i]/=zm; out.push(net(z));
    } return out; };
})();
const HIT=0.75; // tỉ lệ ô vuông định vị phải khớp
const OMR = (() => {
  const BR = 12; // bán kính ô tô trong không gian mẫu

  function solveH(src, dst){ // 4 điểm -> ma trận 3x3
    const A=[], b=[];
    for(let i=0;i<4;i++){
      const [x,y]=src[i],[u,v]=dst[i];
      A.push([x,y,1,0,0,0,-u*x,-u*y]); b.push(u);
      A.push([0,0,0,x,y,1,-v*x,-v*y]); b.push(v);
    }
    const n=8;
    for(let c=0;c<n;c++){
      let p=c; for(let r=c+1;r<n;r++) if(Math.abs(A[r][c])>Math.abs(A[p][c])) p=r;
      [A[c],A[p]]=[A[p],A[c]]; [b[c],b[p]]=[b[p],b[c]];
      for(let r=0;r<n;r++){ if(r===c) continue; const f=A[r][c]/A[c][c];
        for(let k=c;k<n;k++) A[r][k]-=f*A[c][k]; b[r]-=f*b[c]; }
    }
    const h=b.map((v,i)=>v/A[i][i]); h.push(1); return h;
  }
  const apH=(h,x,y)=>{ const w=h[6]*x+h[7]*y+h[8]; return [(h[0]*x+h[1]*y+h[2])/w,(h[3]*x+h[4]*y+h[5])/w]; };

  function findSquares(g,W,H){
    // ngưỡng thích nghi bằng ảnh tích phân
    const I=new Float64Array((W+1)*(H+1));
    for(let y=0;y<H;y++){ let s=0; for(let x=0;x<W;x++){ s+=g[y*W+x]; I[(y+1)*(W+1)+x+1]=I[y*(W+1)+x+1]+s; } }
    const R=Math.max(8,Math.round(Math.max(W,H)/40));
    const bin=new Uint8Array(W*H);
    for(let y=0;y<H;y++){ const y0=Math.max(0,y-R),y1=Math.min(H,y+R+1);
      for(let x=0;x<W;x++){ const x0=Math.max(0,x-R),x1=Math.min(W,x+R+1);
        const m=(I[y1*(W+1)+x1]-I[y0*(W+1)+x1]-I[y1*(W+1)+x0]+I[y0*(W+1)+x0])/((y1-y0)*(x1-x0));
        bin[y*W+x]= g[y*W+x] < m*0.72 && g[y*W+x] < m-14 ? 1 : 0; } }
    // gán nhãn thành phần liên thông (BFS)
    const lab=new Int32Array(W*H), out=[], st=new Int32Array(W*H);
    let L=0;
    for(let i=0;i<W*H;i++){
      if(!bin[i]||lab[i]) continue;
      L++; let top=0; st[top++]=i; lab[i]=L;
      let n=0,minx=W,maxx=0,miny=H,maxy=0,sx=0,sy=0;
      while(top){ const p=st[--top], x=p%W, y=(p-x)/W; n++; sx+=x; sy+=y;
        if(x<minx)minx=x; if(x>maxx)maxx=x; if(y<miny)miny=y; if(y>maxy)maxy=y;
        if(x>0&&bin[p-1]&&!lab[p-1]){lab[p-1]=L;st[top++]=p-1;}
        if(x<W-1&&bin[p+1]&&!lab[p+1]){lab[p+1]=L;st[top++]=p+1;}
        if(y>0&&bin[p-W]&&!lab[p-W]){lab[p-W]=L;st[top++]=p-W;}
        if(y<H-1&&bin[p+W]&&!lab[p+W]){lab[p+W]=L;st[top++]=p+W;} }
      const w=maxx-minx+1,h=maxy-miny+1;
      if(w>=6&&h>=6&&w<W/12&&h<H/12&&w/h>0.65&&w/h<1.5&&n/(w*h)>0.72)
        out.push({x:sx/n,y:sy/n,a:n,w,h});
    }
    return out;
  }

  // thử từng mẫu phiếu, lấy mẫu có các vòng tròn khớp nhất
  function readAuto(g,W,H,Ts){
    const sq=findSquares(g,W,H);
    const rs=Ts.map(T=>read(g,W,H,T,sq)), ok=rs.filter(r=>!r.error);
    if(!ok.length) return rs[0];
    return ok.reduce((a,b)=>b.fit>a.fit?b:a);
  }
  function read(g,W,H,T,sq){
    sq=sq||findSquares(g,W,H);
    if(sq.length<4) return {error:'Không tìm thấy các ô vuông định vị trên phiếu.'};
    const M=T.markers, ci=T.corners;
    const tpC=[M[ci[0]],M[ci[1]],M[ci[2]],M[ci[3]]];
    // mỗi góc lấy vài ứng viên, chọn bộ 4 góc làm nhiều ô định vị khớp nhất (tránh nhầm vật trên bàn)
    const top=f=>sq.slice().sort((a,b)=>f(b)-f(a)).slice(0,7);
    const cTL=top(q=>-(q.x+q.y)), cTR=top(q=>q.x-q.y), cBR=top(q=>q.x+q.y), cBL=top(q=>q.y-q.x);
    let imC=null, Hm=null, bestSc=-1; const seen=new Uint8Array(sq.length);
    for(const a of cTL) for(const b of cTR) for(const c of cBR) for(const d of cBL){
      const as=[a.a,b.a,c.a,d.a]; if(Math.max(...as)>4*Math.min(...as)) continue;
      const w1=b.x-a.x, w2=c.x-d.x, h1=d.y-a.y, h2=c.y-b.y;
      if(w1<W*0.2||w2<W*0.2||h1<H*0.2||h2<H*0.2||w1/w2>2||w2/w1>2||h1/h2>2||h2/h1>2) continue;
      const pts=[[a.x,a.y],[b.x,b.y],[c.x,c.y],[d.x,d.y]];
      // tứ giác phải lồi và các góc không quá méo
      let good=true; for(let k=0;k<4;k++){ const p=pts[k],n=pts[(k+1)%4],o=pts[(k+3)%4], ux=n[0]-p[0],uy=n[1]-p[1],vx=o[0]-p[0],vy=o[1]-p[1]; if((ux*vy-uy*vx)/(Math.hypot(ux,uy)*Math.hypot(vx,vy))<0.6){ good=false; break; } }
      if(!good) continue;
      const hh=solveH(tpC,pts); seen.fill(0);
      const u=Math.hypot(b.x-a.x,b.y-a.y)/Math.hypot(tpC[1][0]-tpC[0][0],tpC[1][1]-tpC[0][1]), lim=(22*u)**2;
      let sc=0;
      for(const m of M){ const p=apH(hh,m[0],m[1]); let bd=lim, bi=-1;
        for(let k=0;k<sq.length;k++){ const q=sq[k], e=(q.x-p[0])**2+(q.y-p[1])**2; if(e<bd){ bd=e; bi=k; } }
        if(bi>=0&&!seen[bi]){ seen[bi]=1; sc+=1-bd/lim; } }
      if(sc>bestSc){ bestSc=sc; imC=pts; Hm=hh; }
    }
    if(!imC||bestSc/M.length<HIT) return {error:'Không thấy đủ các ô vuông định vị trên phiếu.',hit:bestSc/M.length};
    const s=Math.hypot(imC[1][0]-imC[0][0],imC[1][1]-imC[0][1])/Math.hypot(tpC[1][0]-tpC[0][0],tpC[1][1]-tpC[0][1]);
    if(!(s>0.15)) return {error:'Ảnh quá nhỏ hoặc không nhận ra phiếu.'};
    // khớp các ô định vị nhỏ -> sai lệch cục bộ
    const res=[];
    M.forEach(m=>{ const p=apH(Hm,m[0],m[1]); let best=null,bd=40*s;
      sq.forEach(q=>{ const d=Math.hypot(q.x-p[0],q.y-p[1]); if(d<bd){bd=d;best=q;} });
      if(best) res.push({t:m,dx:best.x-p[0],dy:best.y-p[1]}); });
    const map=(x,y)=>{ const p=apH(Hm,x,y); let sw=0,sx=0,sy=0;
      res.forEach(r=>{ const d2=(r.t[0]-x)**2+(r.t[1]-y)**2+400; const w=1/(d2*d2); sw+=w; sx+=w*r.dx; sy+=w*r.dy; });
      return sw?[p[0]+sx/sw,p[1]+sy/sw]:p; };
    const R=BR*s;
    const px=(x,y)=>{ x=Math.round(x); y=Math.round(y); return (x<0||y<0||x>=W||y>=H)?255:g[y*W+x]; };
    const CS=Array.from({length:24},(_,k)=>[Math.cos(k*Math.PI/12),Math.sin(k*Math.PI/12)]);
    const circ=(x,y,r)=>{ let t=0; for(const [c,q] of CS) t+=px(x+c*r,y+q*r); return t/24; };
    // trung bình và độ gợn (vân chì) bên trong ô
    const inner=(x,y,r)=>{ const r2=r*r; let t=0,q=0,n=0;
      for(let dy=-Math.ceil(r);dy<=r;dy++) for(let dx=-Math.ceil(r);dx<=r;dx++) if(dx*dx+dy*dy<=r2){ const v=px(x+dx,y+dy); t+=v; q+=v*v; n++; }
      t/=n; return [t,Math.sqrt(Math.max(0,q/n-t*t))]; };
    const marks=[], fits=[], TH=0.11, KG=1.5;
    // mỗi khối: dò dịch chuyển nhỏ cho khớp vòng tròn, rồi đo độ đậm
    // rt: bán kính vòng tròn in trên mẫu (ô mã đề nhỏ hơn các ô còn lại); q: tỉ lệ vùng đo bên trong
    function block(pts,rt=BR-1,q=0.72){
      const base=pts.map(p=>map(p[0],p[1])), rr=rt*s, ro=rr+Math.max(1.6,2.1*s);
      let best=[0,0],bs=-1e9; const S=Math.max(2,Math.round(7*s));
      for(let dy=-S;dy<=S;dy++) for(let dx=-S;dx<=S;dx++){
        let sc=0; for(const p of base) sc+=Math.min(60,circ(p[0]+dx,p[1]+dy,ro)-circ(p[0]+dx,p[1]+dy,rr));
        sc-=base.length*(dx*dx+dy*dy)*0.06; if(sc>bs){bs=sc;best=[dx,dy];} }
      // giấy cong: dò lệch riêng từng ô rồi khớp thành một phép biến đổi mượt cho cả khối, bỏ ô dò nhầm vào đường kẻ
      const near=(p,m,pen)=>{ let b=[0,0],v0=-1e9; for(let dy=-m;dy<=m;dy++) for(let dx=-m;dx<=m;dx++){ const v=circ(p[0]+dx,p[1]+dy,ro)-circ(p[0]+dx,p[1]+dy,rr)-(dx*dx+dy*dy)*pen; if(v>v0){v0=v;b=[dx,dy];} } return b; };
      let pos=base.map(p=>[p[0]+best[0],p[1]+best[1]]);
      const cxm=pos.reduce((t,p)=>t+p[0],0)/pos.length, cym=pos.reduce((t,p)=>t+p[1],0)/pos.length, D=pos.map(p=>near(p,Math.max(3,Math.round(4*s)),0.3)); let w=D.map(()=>1), fit=()=>[0,0];
      for(let it=0;it<5;it++){ const A=[[0,0,0],[0,0,0],[0,0,0]],B=[[0,0],[0,0],[0,0]];
        pos.forEach((p,i)=>{ const u=[1,(p[0]-cxm)/50,(p[1]-cym)/50]; for(let a=0;a<3;a++){ for(let b=0;b<3;b++) A[a][b]+=w[i]*u[a]*u[b]; for(let b=0;b<2;b++) B[a][b]+=w[i]*u[a]*D[i][b]; } });
        for(let a=1;a<3;a++) A[a][a]+=0.5; A[0][0]+=0.01;
        const M=A.map((r,i)=>[...r,...B[i]]); for(let c=0;c<3;c++) for(let r=0;r<3;r++) if(r!==c){ const f=M[r][c]/M[c][c]; for(let k=c;k<5;k++) M[r][k]-=f*M[c][k]; }
        const K=[0,1].map(b=>[0,1,2].map(a=>M[a][3+b]/M[a][a])); fit=p=>K.map(k=>k[0]+k[1]*(p[0]-cxm)/50+k[2]*(p[1]-cym)/50);
        w=pos.map((p,i)=>{ const f=fit(p); return 1/(1+((f[0]-D[i][0])**2+(f[1]-D[i][1])**2)/0.8); }); }
      pos=pos.map(p=>{ const f=fit(p); return [p[0]+f[0],p[1]+f[1]]; }).map(p=>{ const b=near(p,1,2); return [p[0]+b[0],p[1]+b[1]]; });
      fits.push(...pos.map(p=>{ const o=circ(p[0],p[1],ro); return (o-circ(p[0],p[1],rr))/Math.max(40,o)>0.02 ? 1 : 0; }));
      const xs=pos.map(p=>p[0]), ys=pos.map(p=>p[1]);
      const x0=Math.min(...xs)-R*2,x1=Math.max(...xs)+R*2,y0=Math.min(...ys)-R*2,y1=Math.max(...ys)+R*2;
      const vals=[]; for(let y=y0;y<y1;y+=2) for(let x=x0;x<x1;x+=2) vals.push(px(x,y));
      vals.sort((a,b)=>a-b); const bg=Math.max(40,vals[Math.floor(vals.length*0.85)]);
      const cells=pos.map(p=>{ const o=CS.map(([c,v])=>px(p[0]+c*ro*1.12,p[1]+v*ro*1.12)).sort((a,b)=>a-b);
        const lb=Math.max(25,Math.min(o[18],bg*1.1)), [m,sd]=inner(p[0],p[1],rr*q); return {x:p[0],y:p[1],raw:1-m/lb,sr:sd/lb}; });
      const mid=k=>{ const v=cells.map(c=>c[k]).sort((a,b)=>a-b); return (v[Math.floor(v.length*0.2)]+v[Math.floor(v.length*0.4)])/2; };
      const nen=mid('raw'), gon=mid('sr');
      // d: độ sậm so với ô trống + phần gợn vượt mức của ô trống (ô chì bị lóa đèn sáng như giấy nhưng vẫn gợn)
      cells.forEach(c=>{ c.dd=c.raw-nen; c.g=Math.max(0,c.sr-gon); c.d=Math.max(c.dd,0)+KG*c.g; }); return cells;
    }
    const FAINT=0.15;
    // chọn trong một nhóm lựa chọn: trả về chỉ số hoặc -1 (trống) / -2 (tô nhiều)
    let faint=false;
    function choose(cells,lo=0){
      const ds=cells.map(c=>c.d), mx=Math.max(...ds), i=ds.indexOf(mx), th=TH, nhi=Math.max(...ds.filter((_,k)=>k!==i));
      const on=ds.filter(d=>d>th && d>mx*0.6).length;
      // ô rất mờ chỉ nhận khi sậm hơn hẳn các ô cùng hàng/cột
      const r = mx<th || mx<lo || (mx<0.15 && mx-nhi<0.04) ? -1 : (on>1 ? -2 : i);
      faint = r>=0 && mx<FAINT;
      cells.forEach((c,k)=>marks.push({x:c.x,y:c.y,r:R,d:c.d,dd:c.dd,g:c.g,st: r===-2 ? (c.d>th && c.d>mx*0.6?'warn':'off') : (k===r?(faint?'faint':'on'):'off')}));
      return r;
    }
    const digits=(G)=>{ const cells=block(G.flat(),9,0.7); const C=G[0].length, out=[];
      for(let c=0;c<C;c++){ const col=[]; for(let r=0;r<G.length;r++) col.push(cells[r*C+c]); out.push(choose(col)); }
      return out; };
    const flags=[];
    const dstr=a=>a.map(v=>v>=0?String(v):(v===-2?'?':'')).join('');
    const mdA=digits(T.made);
    let hw=null;
    if(T===TPL2){ const bl=(x,y)=>{ const p=map(x,y),X=Math.floor(p[0]),Y=Math.floor(p[1]),u=p[0]-X,v=p[1]-Y; return (px(X,Y)*(1-u)+px(X+1,Y)*u)*(1-v)+(px(X,Y+1)*(1-u)+px(X+1,Y+1)*u)*v; };
      // map() tốn thời gian: tính sẵn lưới rồi nội suy
      const x0=1280,y0=126,q=.5,w0=242,h0=108,M=new Float32Array(w0*h0); for(let j=0;j<h0;j++) for(let i=0;i<w0;i++) M[j*w0+i]=bl(x0+i*q,y0+j*q);
      hw=HW((x,y)=>{ const i=Math.max(0,Math.min(w0-1,Math.round((x-x0)/q))),j=Math.max(0,Math.min(h0-1,Math.round((y-y0)/q))); return M[j*w0+i]; }); }
    if(mdA.includes(-2)) flags.push('Mã đề tô nhiều ô');
    const p1=[];
    for(let b=0;b<4;b++){ const G=T['p1_'+b], cells=block(G.flat());
      for(let r=0;r<10;r++){ const k=choose(cells.slice(r*4,r*4+4)); p1.push(k>=0?'ABCD'[k]:''); if(k===-2) flags.push('Phần I câu '+(b*10+r+1)+' tô nhiều đáp án'); else if(faint) flags.push('Phần I câu '+(b*10+r+1)+' tô mờ'); } }
    const p2=[];
    for(let b=0;b<8;b++){ const cells=block(T['p2_'+b].flat()), q=[];
      for(let r=0;r<4;r++){ const k=choose(cells.slice(r*2,r*2+2)); q.push(k===0?'Đ':k===1?'S':''); if(k===-2) flags.push(`Phần II câu ${b+1}${'abcd'[r]} tô cả Đ và S`); else if(faint) flags.push(`Phần II câu ${b+1}${'abcd'[r]} tô mờ`); }
      p2.push(q); }
    const p3=[];
    for(let b=0;b<6;b++){ const Q=T['p3_'+b];
      const all=[Q.minus,...Q.comma,...Q.digits.flat()], cells=block(all);
      const mi=cells[0], cm=[cells[1],cells[2]], dg=cells.slice(3);
      // vết tẩy: nhạt hơn hẳn ô tô đậm nhất của cùng câu thì coi như trống
      const lo=0.3*Math.max(...cells.map(c=>c.d));
      let str='', bad=false, fa=false;
      for(let c=0;c<4;c++){ const opts=[], sym=[];
        if(c===0){opts.push(mi);sym.push('-');}
        if(c===1||c===2){opts.push(cm[c-1]);sym.push(',');}
        for(let r=0;r<10;r++){opts.push(dg[r*4+c]);sym.push(String(r));}
        const k=choose(opts,lo); if(k>=0) str+=sym[k]; if(k===-2) bad=true; if(faint) fa=true; }
      if(bad) flags.push(`Phần III câu ${b+1} có cột tô nhiều ô`); else if(fa) flags.push(`Phần III câu ${b+1} tô mờ`);
      p3.push(str); }
    return {T, hit:bestSc/M.length, fit:fits.reduce((a,b)=>a+b,0)/fits.length, toImg:map, made:dstr(mdA), mp:mdA.map(v=>v>=0?String(v):'_').join(''), hw, p1, p2, p3, marks, flags, corners:imC};
  }
  return {read, readAuto};
})();


if(typeof WorkerGlobalScope!=='undefined') onmessage=e=>{
  const {id,g,W,H}=e.data; let r;
  try{ r=OMR.readAuto(g,W,H,TPLS); }catch(err){ r={error:'Lỗi khi đọc ảnh.'}; }
  if(r.error) return postMessage({id,r:{error:r.error}});
  const [x0,y0,x1,y1]=r.T.name;
  const nameBox=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(p=>r.toImg(p[0],p[1]));
  const codeBox=r.T===TPL2?[[1284,130],[1396,130],[1396,175],[1284,175]].map(p=>r.toImg(p[0],p[1])):null;
  postMessage({id,r:{codeBox,fit:r.fit,ten:r.T.ten,made:r.made,mp:r.mp,hw:r.hw,p1:r.p1,p2:r.p2,p3:r.p3,marks:r.marks,flags:r.flags,corners:r.corners,nameBox}});
};
