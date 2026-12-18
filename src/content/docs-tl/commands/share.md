---
title: Share — Magpadala ng Link na Nagbubukas ng Kopya ng Iyong Drawing sa Pamamagitan ng Google Drive
description: "Sine-save ng Share window ang drawing sa iyong Google Drive at gumagawa ng link. Sinumang may link ay nagbubukas ng sarili nilang kopya sa KulmanLab, nang walang sign-in, at hindi kailanman nagbabago ang iyong drawing."
keywords: [ibahagi ang CAD drawing, ibahagi ang DXF link, ibahagi ang drawing online, pagbabahagi ng CAD sa Google Drive, magpadala ng link ng CAD file, KulmanLab share, tingnan ang CAD drawing gamit ang link, pagbabahagi gamit ang link]
group: file
order: 5
---

# Share

Gumagawa ng link sa kasalukuyang drawing ang `Ibahagi` command. I-on ang **Pagbabahagi gamit ang link** at ise-save ng KulmanLab ang drawing sa iyong Google Drive at bibigyan ka ng link; ang sinumang magbukas nito ay makakakuha ng **sarili nilang kopya** sa kanilang browser, nang walang sign-in. Walang binabago nila na aabot sa iyong drawing.

## Paano magbahagi ng drawing

1. I-click ang **Ibahagi sa Google Drive** sa kanang itaas ng screen, o i-type ang `Ibahagi` sa terminal. Magbubukas ang window na **Ibahagi**.
2. I-on ang **Pagbabahagi gamit ang link**. Sa unang beses, magbubukas ang Google ng sign-in window na humihingi ng access sa mga file na sine-save ng KulmanLab sa iyong Drive.
3. Ise-save ng KulmanLab ang drawing at ipapakita ang link. I-click ang **Kopyahin** at ipadala ito sa sinumang dapat makakita ng drawing.

Isara ang window gamit ang ✕, sa pag-click sa labas nito, o gamit ang `Escape`. Patuloy na gumagana ang link kahit nakasara na ang window.

## Ano ang ipinapakita ng window

- **Ang drawing.** Ang pangalan ng file nito, kasama ang bilang ng **Mga bagay**, **Mga layer** at **Mga layout** nito at ang **Laki** nito, para makita mo kung ano ang ibinabahagi.
- **Pagbabahagi gamit ang link.** Ang switch. Kapag naka-off, hindi ibinabahagi ang drawing. Kapag naka-on, sinumang may link ay makakapagbukas ng kopya.
- **Maikling paliwanag.** Ise-save ang drawing bilang file sa folder na KulmanLab ng iyong Google Drive, at ang nakikita lang ng KulmanLab ay ang mga file na ito mismo ang nag-save doon. Binubuksan ng mga tao ang link sa KulmanLab nang walang sign-in, bawat isa ay may sariling kopya, at kapag in-off ang pagbabahagi o binura ang file, hindi na mabubuksan ng link ang drawing.
- **Status ng sync at ang link,** kapag naka-on na ang pagbabahagi (sa ibaba).

## Panatilihing napapanahon ang link

Binubuksan ng link ang drawing **ayon sa itsura nito noong huli kang nag-sync**, hindi ayon sa kasalukuyan. Kapag naka-on na ang pagbabahagi, sasabihin ng window na *Naka-sync sa Google Drive* kasama ang oras, at ikinukumpara nito ang file sa iyong drawing ayon sa nilalaman:

| Mensahe | Kahulugan |
|---|---|
| Binubuksan ng link ang drawing kung ano ito ngayon. | Walang nagbago mula sa huling sync. |
| Nagbago na ang drawing mula noon. Mag-sync ngayon para maibahagi ang mga pagbabago. | Na-edit mo ito. Nagiging naka-highlight ang button na **I-sync ngayon**. |

I-click ang **I-sync ngayon** para i-save muli ang drawing sa parehong file sa Drive. Hindi kailanman nagbabago ang mismong link.

JSON ng drawing ang file, ang parehong file na isinusulat ng [Export Manager](../export-manager/) sa Drive kapag ine-export mo ang drawing na iyon bilang JSON, kaya ina-update din ng pag-export doon ang binubuksan ng link.

## Ano ang nakikita ng kabilang tao

Kapag binuksan ang link, nilo-load nito ang KulmanLab, binabasa ang file mula sa Drive, at iniimbak ito bilang **bagong drawing sa sarili nilang browser**. Sasabihin sa kanila ng terminal: *Nabuksan ang <file> na ibinahagi sa iyo: sarili mong kopya ito sa browser na ito, at hindi nagbabago ang orihinal.* Bumabalik ang address bar sa sariling address ng app, at nase-save ang drawing sa kanilang [File Manager](../file-manager/) tulad ng alinmang iba.

Binubuksan din ng link na idinikit sa tab kung saan bukas na ang KulmanLab ang drawing doon. Kung na-off ang link o nabura ang file, makakatanggap sila ng babala, *Hindi na mabubuksan ang ibinahaging drawing*, at bubukas gaya ng dati ang pinakahuli nilang drawing. Kung pumalya ang koneksyon nila, sasabihin ng babala na suriin ito at buksan muli ang link.

## Paghinto sa pagbabahagi

I-off ang **Pagbabahagi gamit ang link**, o burahin ang file sa iyong Google Drive. Hindi na bubuksan ng link ang drawing. Mananatili sa gumawa ang mga kopyang nagawa na.

## Kapag nabigo ang pagbabahagi

| Mensahe | Ano ang gagawin |
|---|---|
| Hindi pinayagan ng Google ang pampublikong link para sa file na ito | Kadalasang hinaharangan ng mga account sa trabaho at paaralan ang pagbabahagi sa labas ng organisasyon. Gumamit ng personal na account, o [i-export](../export-manager/) ang file at ipadala ito sa halip. |
| Hindi pinayagan ang access sa Google Drive | Isinara o tinanggihan mo ang window ng Google. I-on muli ang switch at payagan ang access. |
| Na-block ang window ng pag-sign in sa Google | Payagan ang mga pop-up para sa site na ito, saka subukan ulit. |

## Mabuting malaman

- Nakatakda ang file sa Drive na **makikita ng sinumang may link**. Ibahagi lang ang link sa mga taong dapat makakita ng drawing.
- Kailangan ng pagbabahagi ang Google. Sa mga bansang hindi naaabot ang Google, hindi ipinapakita ang Share button at ang `Ibahagi` command.

## Kaugnay na commands

- [Export Manager](../export-manager/) — mag-save ng DXF o JSON sa iyong computer o Google Drive
- [Import](../import/) — magbukas ng drawing mula sa iyong computer o Google Drive
- [File Manager](../file-manager/) — mga drawing na naka-save sa iyong browser, kasama ang mga ibinahaging kopya na binuksan mo
