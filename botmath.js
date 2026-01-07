function solveEquation(input) {
  input = input.replace(/\s+/g, "");
  if (!input.includes("=")) throw "معادله باید شامل = باشد.";

  let [L, R] = input.split("=");
  const parseSide = (expr) => {
    let a=0, b=0, c=0;
    expr = expr.replace(/-/g,"+-");
    let terms = expr.split("+").filter(Boolean);
    terms.forEach(t=>{
      if(t.includes("x^2")){
        let coef = t.replace("x^2","");
        a += coef==""?1:parseFloat(coef);
      } else if(t.includes("x")){
        let coef = t.replace("x","");
        b += coef==""?1:parseFloat(coef);
      } else {
        c += parseFloat(t);
      }
    });
    return {a,b,c};
  };
  let Lc = parseSide(L), Rc = parseSide(R);
  let a = Lc.a - Rc.a, b = Lc.b - Rc.b, c = Lc.c - Rc.c;

  if(a===0 && b===0 && c===0) return "بی‌نهایت جواب دارد.";
  if(a===0 && b===0) return "بدون جواب.";
  if(a===0) return "x = " + (-c/b);

  let D = b*b - 4*a*c;
  if(D<0) return "جواب حقیقی ندارد.";
  if(D===0) return "ریشه مضاعف: x = " + (-b/(2*a));
  let x1 = (-b + Math.sqrt(D))/(2*a);
  let x2 = (-b - Math.sqrt(D))/(2*a);
  return `x₁ = ${x1} ، x₂ = ${x2}`;
}

document.getElementById("solveBtn").addEventListener("click", ()=>{
  let eq = document.getElementById("eq").value;
  try {
    let res = solveEquation(eq);
    document.getElementById("result").innerHTML = "<p>"+res+"</p>";
  } catch(e){
    document.getElementById("result").innerHTML = "<p style='color:#ff1493'>"+e+"</p>";
  }
});

document.querySelectorAll(".ex").forEach(el=>{
  el.addEventListener("click", ()=>{
    document.getElementById("eq").value = el.textContent;
    document.getElementById("solveBtn").click();
  });
});
