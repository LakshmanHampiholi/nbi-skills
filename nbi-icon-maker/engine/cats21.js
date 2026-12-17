// Requested second takes. Unsuffixed published names are preserved.
function AI2() {
  var I = {}, original = AI(), revisedBrain = REDRAWS3().find(ic => ic.name === 'brain');
  // Explicit -01 aliases make the requested -01/-02 pairs reviewable without renaming published icons.
  original.forEach(ic => { if (ic.name === 'brain') ic = revisedBrain; var copy = {}; KEYS.forEach(k => copy[k] = ic[k].slice()); I[ic.name + '-01'] = copy; });
  I['sparkles-02'] = loose([sp(10, 12, 7)], [sp(19, 5, 2.8), sp(19, 19, 2.3)]);
  I['sparkle-02'] = { stroke: [star(12, 12, 6, 9, 3.5, 1, 2)] };
  var bubble = poly([[3, 4], [21, 4], [21, 17], [10, 17], [4, 21], [4, 17], [3, 17]], [4, 4, 4, 1, 1, 1, 1], true);
  I['ai-chat-02'] = inner([bubble], [bubble], sp(12, 10.5, 3.5));
  var lens = circle(10.5, 10.5, 7.5), handle = line(15.8, 15.8, 21, 21);
  I['ai-search-02'] = inner([lens, handle], [lens], sp(10.5, 10.5, 3.25), { add: [handle] });
  var mountain = poly([[7, 17], [11, 13], [14, 16], [17, 12]], [0, 1, 1, 0]);
  I['ai-image-02'] = inner([frame(), mountain], [frame()], sp(8, 8, 2.5), { cut: [mountain] });
  var wand = poly([[4, 20], [14, 10]], [0, 0]), glint = sp(17, 6.5, 4), small = sp(6, 7, 2.5);
  I['magic-wand-02'] = loose([wand, line(6.5, 17.5, 9.5, 14.5)], [glint, small]);
  var head = poly([[7, 3], [17, 3], [17, 7], [21, 7], [21, 16], [17, 16], [17, 21], [7, 21], [7, 17], [3, 17], [3, 7], [7, 7]], [2, 2, 1, 3, 3, 1, 2, 2, 1, 3, 3, 1], true);
  var seam = poly([[12, 3], [12, 9], [10, 12], [12, 15], [12, 21]], [0, 1.5, 1.5, 1.5, 0]);
  I['brain-02'] = { stroke: [head, seam], fill: [head], cut: [seam] };
  var robot = box(4, 7, 20, 20, 4), eyes = [dot(9, 11.5), dot(15, 11.5)], ant = line(12, 3, 12, 7), smile = line(9, 16, 15, 16);
  I['robot-02'] = { stroke: [robot, ant, smile].concat(eyes), fill: [robot], add: [ant], cut: [smile], holes: [circle(9, 11.5, 1.25), circle(15, 11.5, 1.25)] };
  var chip = box(6, 6, 18, 18, 3), pins = [line(12, 3, 12, 6), line(12, 18, 12, 21), line(3, 12, 6, 12), line(18, 12, 21, 12)];
  I['ai-chip-02'] = inner([chip].concat(pins), [chip], sp(12, 12, 3), { add: pins });
  I['ai-voice-02'] = loose([line(3, 9, 3, 15), line(7.5, 4, 7.5, 20), line(12, 8, 12, 16)], [sp(18.5, 12, 3.5)]);
  I['ai-document-02'] = inner([docC(), docFold()], [docC()], sp(12, 14, 3.5), { cut: [poly([[14, 4.5], [14, 8], [17.5, 8]], [0, 2, 0])] });
  var field = box(3, 5, 21, 19, 4.5), prompt = chev([[6, 9], [8.5, 12], [6, 15]], 1);
  I['prompt-02'] = inner([field, prompt], [field], sp(15, 12, 2.8), { cut: [prompt] });
  var cloudOpen = poly([[13, 19], [3, 19], [3, 12.5], [7.5, 12.5], [7.5, 6.5], [16.5, 6.5], [16.5, 10.5], [21, 10.5], [21, 12]], [0, 3.5, 3.5, 1.5, 4.5, 4.5, 1.5, 2, 0]);
  I['ai-cloud-02'] = badge([cloudOpen], [cloud()], sp(18, 18, 4), circle(18, 18, 6));
  var bracket = poly([[8, 9], [4, 9], [4, 21], [8, 21]], [0, 2, 2, 0]);
  I['ai-code-02'] = loose([bracket, mirD(bracket)], [sp(12, 5.5, 3.5)]);
  var avatar = circle(8, 7, 3), body = poly([[3, 21], [3, 15], [18, 15], [18, 21]], [0, 4.5, 4.5, 0]);
  I['ai-user-02'] = { stroke: [avatar, body], fill: [avatar, body + ' Z'], fillIn: [sp(18, 6, 3.5)], addFillIn: [sp(18, 6, 3.5)] };
  var bulb = poly([[9, 16], [9, 14], [6, 11], [6, 4], [18, 4], [18, 11], [15, 14], [15, 16]], [0, 1.5, 3, 6, 6, 3, 1.5, 0], true), base = line(9.5, 20, 14.5, 20);
  I['ai-idea-02'] = inner([bulb, base], [bulb], sp(12, 9, 2.8), { add: [base] });
  var cog = gear(9, 14, 6, 6, 4.6, .24, .2, 1), hub = circle(9, 14, 2);
  I['ai-settings-02'] = { stroke: [cog, hub], fill: [cog], holes: [hub], fillIn: [sp(18, 5.5, 3.5)], addFillIn: [sp(18, 5.5, 3.5)] };
  var shieldOpen = poly([[12.5, 3.5], [4.5, 3.5], [4.5, 13], [12, 22.25], [19.5, 13], [19.5, 11.25]], [0, 3.5, 8, 3, 0, 0]);
  I['ai-shield-02'] = badge([shieldOpen], [shield()], sp(18.5, 5.5, 3.25), circle(18.5, 5.5, 5.25));
  var screen = box(3, 4, 21, 20, 4), screenOpen = poly([[21, 11], [21, 4], [3, 4], [3, 20], [12, 20]], [0, 4, 4, 4, 0]), play = poly([[8, 8], [13, 11.5], [8, 15]], [1, 1, 1], true);
  I['ai-video-02'] = badge([screenOpen, play], [screen], sp(18, 18, 3.5), circle(18, 18, 5.5), { holes: [play] });
  var nodes = [[5, 18], [12, 5.5], [19, 18]], circles = nodes.map(p => circle(p[0], p[1], 2.25)), hubN = circle(12, 13, 1);
  var links = nodes.map(p => line(...toward(p, [12, 13], 2.25), ...toward([12, 13], p, 1)));
  I['neural-network-02'] = { stroke: circles.concat(links), fill: circles, add: links, fillIn: [hubN], addFillIn: [hubN] };
  var layer = poly([[12, 3], [21, 8.5], [12, 14], [3, 8.5]], [1.5, 1.5, 1.5, 1.5], true), lower = poly([[3, 14], [12, 20.5], [21, 14]], [0, 1.5, 0]);
  I['model-02'] = { stroke: [layer, lower], fill: [layer], add: [lower] };
  var scan = poly([[7, 4], [3, 4], [3, 20], [7, 20]], [0, 2.5, 2.5, 0]);
  I['ai-scan-02'] = loose([scan, mirD(scan)], [sp(12, 12, 4)]);
  var penBody = pen([5, 21], [0, -1], 15, 4);
  I['ai-edit-02'] = { stroke: [penBody], fill: [penBody], fillIn: [sp(16, 8, 5)], addFillIn: [sp(16, 8, 5)] };
  var folder = poly([[3, 20], [3, 4], [8.75, 4], [10.75, 6.5], [21, 6.5], [21, 20]], [4.5, 3, 1.5, 1.5, 3.5, 4.5], true), folderOpen = poly([[21, 11], [21, 6.5], [10.75, 6.5], [8.75, 4], [3, 4], [3, 20], [12, 20]], [0, 3.5, 1.5, 1.5, 3, 4.5, 0]);
  I['ai-folder-02'] = badge([folderOpen], [folder], sp(18, 18, 3.5), circle(18, 18, 5.5));
  I['ai-text-02'] = loose([line(3, 5, 13, 5), line(8, 5, 8, 21)], [sp(18, 14, 3.5)]);
  return finalize(I, 'AI');
}

function REVIEW_VARIANTS() {
  var I = {};
  var cone = poly([[4, 9], [9, 9], [19, 4], [19, 18], [9, 14], [4, 14]], [1.5, 1, 1.5, 1.5, 1, 1.5], true), grip = poly([[7, 14], [8, 21], [12, 21], [11, 15]], [0, 1.5, 1.5, 0]);
  I['megaphone-02'] = { stroke: [cone, grip], fill: [cone], add: [grip] };
  I['blocks-02'] = { stroke: [box(3, 12.5, 10.5, 21, 2), box(14.5, 12.5, 21, 21, 2), box(8, 3, 16, 8.5, 1.75)] };
  I['blocks-03'] = { stroke: [box(3, 3, 10, 10, 2), box(14, 3, 21, 10, 2), box(3, 14, 10, 21, 2)] };
  var diamond = rotD(box(14, 14, 20, 20, 1.5), 45, [17, 17]);
  I['blocks-04'] = { stroke: [box(3, 3, 10, 10, 2), box(14, 3, 21, 10, 2), box(3, 14, 10, 21, 2), diamond] };
  var bell = poly([[5, 16], [7, 13.5], [7, 3.5], [17, 3.5], [17, 13.5], [19, 16], [17, 18], [7, 18]], [1.5, 2, 5, 5, 2, 1.5, 3, 3], true), clap = arc(12, 18, 3, 3, 35, 145);
  I['bell-04'] = { stroke: [bell, clap], fill: [bell], add: [clap] };
  var out = finalize(I, 'Communication'); out.forEach(ic => { if (ic.name.startsWith('blocks-')) ic.cat = 'Development'; }); return out;
}
if (typeof module !== 'undefined') module.exports = { AI2, REVIEW_VARIANTS };
