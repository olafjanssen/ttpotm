function ponaDate(y,m,d){
    let t=new Date(y,m-1,d+1).getTime()-172*864e5,p={y:101970,s:0,sd:0};
    while(t>365*864e5+(p.y%4==0&&p.y%128>0?864e5:0))t-=365*864e5+(p.y%4==0&&p.y%128>0?864e5:0),p.y++;
    p.s=Math.floor(t/73/864e5);t-=p.s*73*864e5;p.sd=Math.floor(t/864e5);
    let w=Math.floor((p.sd-1)/12)+1,wD=p.sd?(p.sd-1)%12:0;
    let s=['o-taso-lon','o-awen-kiwen','o-awen-lon','o-sin-pona','o-lon-pona','tenpo-suno-namako'];
    let dt=['kasi','telo','lupa','lape','supa','anpa','pipi','weka','insa','moku','len','ilo','ala'];
    let a=p.sd.toString(12).replace(/a/g,'X').replace(/b/g,'E');
    let b=p.y.toString(12).replace(/a/g,'X').replace(/b/g,'E');
    return (p.s<5?a+'; ':'')+s[p.s]+' '+b+'; '+ (w?dt[wD]:dt[12]);
}
