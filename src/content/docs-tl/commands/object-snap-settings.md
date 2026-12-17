---
title: "ObjectSnapSettings Command — Mga setting ng pagguhit sa iisang window"
description: "Binubuksan ng ObjectSnapSettings command ang window ng Mga setting ng pagguhit — object snap, angle tracking, pagsubaybay sa pag-snap sa object, grid, pag-type ng input, lasso at display — bawat isa ay ipinaliliwanag sa tabi ng listahan na may maliit na guhit."
keywords: ["object snap settings CAD", "tangent snap CAD", "perpendicular snap CAD", "mga setting ng pagguhit", "object snap", "kulmanlab"]
group: interface
order: 9
---


# Object Snap Settings

Binubuksan ng `MgaSettingNgDikit` command ang window ng **Mga setting ng pagguhit**, na naglalaman ng mga drafting setting ng control bar. Ipinaliliwanag ang bawat setting sa tabi ng listahan, na may maliit na guhit na iginuhit gaya ng ginagawa ng canvas. Buksan ito gamit ang gear button sa control bar, o i-type ang `MgaSettingNgDikit`. Ang setting na binago rito ay gaya ng pagpindot sa button nito sa bar, at agad na lumalabas; pinananatili ng **OK** ang mga pagbabago, habang ibinabalik ng **Kanselahin** o ng pagsara ng window ang dati.

## Ang mga setting

May apat na grupo ang window. Sa ilalim ng **Pagdikit sa mga bagay**, bawat snap ay nakapasok sa ilalim ng switch na **OSNAP** at kumukupas habang naka-off ang switch na iyon, na nananatili ang tsek nito para bumalik ito gaya ng dati.

### Pagdikit sa mga bagay

| Setting | Ano ang ginagawa nito |
|---|---|
| `OSNAP` | Binubuksan o pinapatay nang sabay ang lahat ng snap sa drawing: mga punto, interseksyon, tangent, patayo, parallel, extension at pinakamalapit na punto. Bawat isa ay may sariling setting. Hindi apektado ang snap sa grid, pagsubaybay sa pag-snap sa object at angle tracking. Tinotoggle din gamit ang **F3**. Naka-on bilang default. |
| `INT` | Nagsa-snap ang cursor kung saan nagsasalubong ang dalawang linya, arko, bilog o ibang hugis. Habang nakahawak ang cursor sa isang anggulo, nagsa-snap din ito kung saan tumatawid ang direksyong iyon sa isang bagay na iginuhit. Naka-on bilang default. |
| `TANG` | Habang gumuguhit ng linya mula sa isang punto, ilapit ang cursor sa lugar kung saan saktong didikit ang linya sa bilog, arko, ellipse o spline at doon ito didikit. Gumagana sa Line, Polyline at iba pang utos, at kapag hinihila ang dulo ng linya o polyline. Naka-off bilang default. |
| `PERP` | Habang gumuguhit ng linya mula sa isang punto, ilapit ang cursor sa linya, arko, bilog, ellipse, spline o polyline at magsa-snap ito kung saan ito sinasalubong ng bagong linya nang patayo, na minarkahan ng berdeng tamang anggulo. Gumagana sa Line, Polyline at iba pang utos, kapag hinihila ang dulo ng linya o polyline, at sa mga layout viewport. Naka-off bilang default. |
| `PAR` | Habang gumuguhit ng linya mula sa isang punto, ipahinga sandali ang cursor sa isang tuwid na linya para markahan ito ng plus. Pagkatapos, kapag ang bagong linya ay parallel dito, hinahawakan ang cursor sa isang putol-putol na sinag na may nakasulat na anggulo nito, at ang itinipang haba ay naglalagay ng punto sa layong iyon. Nananatili ang mga marka hanggang matapos ang utos. Gumagana kahit naka-off ang angle tracking. Naka-off bilang default. |
| `EXT` | Ang tuwid na linya, o tuwid na segment ng polyline, na nagtatapos sa puntong pinagguguhitan ng utos o sa isang naka-pin na punto ay nagpapatuloy lampas sa dulong iyon. Kapag gumalaw palabas kasunod nito, hinahawakan ang cursor sa may-tuldok na karugtong, na may nakasulat na anggulo nito, at nagsa-snap ito kung saan ito tumatama sa iginuhit, kung saan nagtatagpo ang dalawang karugtong, at kung saan tumatawid ang sinag ng angle lock sa isa. Ang haba na itinipa habang nasa karugtong ay naglalagay ng punto sa layong iyon lampas sa dulo ng linya. Naka-off bilang default. |
| `NEAR` | Kapag walang ibang snap sa malapit, lalapag ang cursor sa pinakamalapit na punto ng nasa ilalim nito: linya, arko, bilog, ellipse, spline o polyline, o ang mga linya ng block, dimension o leader. Gumagana sa bawat utos at kapag hinihila ang grip. Naka-off bilang default. |

Nagsa-snap din ang saradong polyline sa gitna ng lugar na sakop nito, isinasama ang mga arko nito para makuha ng bilugang hugis ang tunay nitong sentro.

Nagpapaligsahan ang mga snap na ito sa layo: nananalo ang pinakamalapit sa cursor. Nananalo ang patayong punto sa ilalim ng cursor laban sa parallel lock, maliban kung may itinitipa na haba sa kahabaan ng sinag.

### Pagsubaybay

| Setting | Ano ang ginagawa nito |
|---|---|
| `ANGL` | Kapag lumapit ang cursor sa isa sa mga anggulong ito mula sa huling punto, nakakandado ito sa direksyong iyon, na ipinapakita bilang putol-putol na sinag. Habang nakakandado, mag-type ng haba at pindutin ang Enter para ilagay ang punto sa layong iyon. Kapag maraming sinag ang abot — hakbang ng anggulo, minarkahang linya, karugtong — nananalo ang pinakamalapit sa cursor. |
| `OTRACK` | **Pagsubaybay sa pag-snap sa object.** Ipahinga sandali ang cursor sa isang snap point para i-pin ito, na minarkahan ng berdeng plus. Ang naka-pin na punto ay nagpapadala ng pahalang at patayong gabay na linya, at dumidikit ang cursor sa mga ito at sa kanilang mga tagpuan. Puwede ring maging panimulang punto ang huling naka-pin: kapag nakakandado ang cursor sa isang anggulo mula rito, mag-type ng haba at pindutin ang Enter para ilagay ang punto sa layong iyon mula rito. |

### Grid

| Setting | Ano ang ginagawa nito |
|---|---|
| `GRID` | Ipinapakita ang grid sa likod. Nagbabago ang agwat nito habang nagzo-zoom. Hindi napapatigil ng pag-off nito ang pagdikit sa grid. |
| `SNAP` | Tumatalon ang cursor sa pinakamalapit na punto ng grid, na minarkahan ng accent na plus, kaya ang mga puntong pipiliin mo ay nasa buong coordinate. Nauuna pa rin ang pagdikit sa isang bagay na malapit sa cursor. Sumusunod sa zoom ang agwat ng grid. |

### Input at display

| Setting | Ano ang ginagawa nito |
|---|---|
| `REL` | Ang na-type na X,Y na punto ay sinusukat mula sa huling napiling punto, na parang nagsisimula sa @. Inaalis ng Backspace ang @ para sa punto sa sariling coordinate ng drawing. Kapag naka-off, i-type mo mismo ang @ para sa offset. |
| `LASSO` | Pindutin at hilahin sa bakanteng espasyo para gumuhit ng malayang loop sa paligid ng gusto mo, sa halip na parihaba. Napipili ang nasasakop ng loop. |
| `LWT` | Iginuguhit ang mga linya sa kanilang kapal, kaya mas makapal ang hitsura ng mas mabibigat na linya. Kapag naka-off, manipis ang bawat linya, na maaaring magpadali sa pagbasa ng siksik na drawing. |

May sariling hanay ang **ANGL** para sa hakbang: pumili ng 10°, 20°, 30°, 45° o 90°, o piliin ang **Custom** at mag-type ng anumang anggulo mula 1° hanggang 180°.

## Sa control bar

Ang `LWT`, `GRID`, `SNAP`, `ANGL`, `REL`, `LASSO` at `OTRACK` ay mga button sa bar, iginuhit bilang mga senyas sa halip na salita: abo kapag naka-off, kulay ng accent kapag naka-on. I-hover ang isa para makita ang pangalan nito, at para sa `ANGL` ang anggulong ginagamit. Ang mga tag sa window na ito ay tumutukoy sa parehong mga button. Sa layout na may napiling viewport, nauuna sa bar ang lock at scale ng viewport. Nasa listahan sa likod ng button na may parisukat at maliit na grip sa sulok ang mga object snap, bago ang button ng paghihiwalay ng object at ang gear; naka-ilaw ito habang naka-on ang object snap. Bawat hanay ng listahan ay nagpapakita ng markang ginagamit ng canvas, pangalan at tsek. Isang divider ang naghihiwalay sa **Pag-snap sa object**, at kumukupas ang mga hanay sa ilalim nito habang naka-off. Hindi kumukupas ang hanay na wala lang tsek; ang mga hanay lang na naka-off ang switch sa itaas ang kumukupas. Pindutin ang **F3** anumang oras, kahit sa gitna ng command o habang nagta-type, para i-on at i-off ang object snap.

Mga default: naka-on ang object snap, interseksyon, display ng grid, pagsubaybay sa pag-snap sa object at mga lineweight; nagsisimula sa 45° ang angle tracking. Naka-off ang snap sa grid, tangent, perpendicular, parallel, extension, nearest, relative input at lasso. Ibinabalik ng **Ibalik sa default** ang bawat setting sa panimula.

---

*Kaugnay: [Pagsubaybay sa pag-snap sa object](../../interface/vector-pins/), [Distance Tracking](../../interface/distance-tracking/), [Grid & Snap](../../interface/grid-snap/), [Coordinate Entry](../../interface/coordinate-entry/)*
