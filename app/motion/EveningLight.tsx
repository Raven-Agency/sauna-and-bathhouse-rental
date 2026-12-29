/* Register directly to the alpha bounds of bor-hero. The mullions, timber,
   two decks and the dark corners are not part of the window masks. */
export function EveningLight(){
 return <svg className="window-light" viewBox="0 0 1150 432.63" preserveAspectRatio="none" focusable="false" aria-hidden="true">
  <defs>
   <clipPath id="window-panes">
    <path d="M681 101 728 95V185L721 182 699 185 706 204 704 218 681 220Z M733 94 783 89V211L779 211 776 203 752 201 747 193 733 189Z M788 89 841 83V191L814 198 810 199 810 214H807V205H799V217H788Z M846 83 902 76V211H895L901 183 880 177 864 180 855 194 846 195Z"/>
    <path d="M802 266H822V335H802Z M829 266H849V335H829Z M855 265H888V369H869V334H855Z"/>
    <path className="west-glass" d="M205 155 230 151V212L215 213 218 238 205 240Z M234 151 262 148V217L247 212H234Z M267 147 302 143V210H280V224H267Z M306 143 335 139V209L325 207 320 214 306 212Z M342 265H366V322H342Z M371 265H404V330H371Z M410 264H446V330H410Z M451 263H485V336H451Z M559 261H614V332H559Z"/>
   </clipPath>
   <clipPath id="deck-echo">
    <path d="M793 376 889 378 896 398 785 395Z"/>
    <path className="west-glass" d="M343 366 485 370 491 384 338 381Z M551 373 614 375 623 389 547 387Z"/>
   </clipPath>
   <linearGradient id="warm-glass">
    <stop stopColor="#743918" stopOpacity="0"/>
    <stop offset=".23" stopColor="#6b3114" stopOpacity=".34"/>
    <stop offset=".55" stopColor="#ffe7ab" stopOpacity=".55"/>
    <stop offset=".79" stopColor="#ffba58" stopOpacity=".22"/>
    <stop offset="1" stopColor="#fb8b13" stopOpacity="0"/>
   </linearGradient>
  </defs>
  <g clipPath="url(#window-panes)"><rect className="fire-track" x="0" y="72" width="430" height="300" fill="url(#warm-glass)"/></g>
  <g clipPath="url(#deck-echo)" opacity=".8"><rect className="fire-track echo" x="0" y="359" width="489" height="40" fill="url(#warm-glass)"/></g>
 </svg>
}

const variantLightMasks:Record<string,string>={
 'mobile-barrel.webp':'M743 94 Q860 53 1000 104 L1028 255 Q980 296 770 278 Z M552 86 L602 82 L602 248 L552 248 Z',
 'indoor-sauna.webp':'M75 132 H470 V166 H75 Z M86 234 H461 V261 H86 Z M684 270 L1045 258 L1090 326 L698 342 Z',
 'sauna-interior.webp':'M270 151 H814 V184 H270 Z M275 270 H866 V303 H275 Z',
 'master-kit.webp':'M44 190 Q148 148 248 219 L245 247 L97 255 Z M330 80 L504 82 L535 222 L320 206 Z'
}
export function VariantEveningLight({source}:{source:string}){
 const mask=variantLightMasks[source.split('/').pop()??'']
 if(!mask)return null
 return <svg className="window-light" viewBox="0 0 1150 432.63" preserveAspectRatio="none" focusable="false" aria-hidden="true"><defs><clipPath id="variant-light-mask"><path d={mask}/></clipPath><linearGradient id="variant-warm-light"><stop stopColor="#ffd29b" stopOpacity="0"/><stop offset=".54" stopColor="#ffd794" stopOpacity=".23"/><stop offset="1" stopColor="#ffbd77" stopOpacity="0"/></linearGradient></defs><g clipPath="url(#variant-light-mask)"><rect className="fire-track" x="0" y="45" width="640" height="320" fill="url(#variant-warm-light)"/></g></svg>
}
