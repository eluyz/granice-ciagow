import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const browser=await chromium.launch({headless:true});
const errors=[];
try {
  for (const viewport of [{width:1280,height:800},{width:390,height:844},{width:360,height:800}]) {
    const page=await browser.newPage({viewport});
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(pathToFileURL(resolve('index.html')).href);
    await page.locator('#courseNav').click();
    assert.equal(await page.locator('[data-module]').count(),8);
    await page.locator('[data-module="0"]').click();
    assert.match(await page.locator('#view h2').textContent(),/Czym jest macierz/);
    for(let i=0;i<3;i++) await page.locator('#courseStep').click();
    await page.locator('#courseGuide [data-c-answer="0"]').click();
    await page.locator('#coursePractice [data-c-answer="1"]').click();
    assert.match(await page.locator('#coursePractice').textContent(),/Poprawnie/);
    await page.locator('#courseNext').click();
    assert.match(await page.locator('#view h2').textContent(),/Dodawanie/);
    await page.locator('#courseBack').click();
    assert.match(await page.locator('[data-module="0"]').textContent(),/1\/7/);
    for(const i of [1,3,4,5,6,7]){
      await page.locator('[data-module="'+i+'"]').click();
      assert.ok(await page.locator('#courseStep').isVisible());
      await page.locator('#courseBack').click();
    }
    await page.locator('[data-module="2"]').click();
    assert.ok(await page.locator('#resume').isVisible());
    await page.locator('#resume').click();
    assert.match(await page.locator('#view h2').textContent(),/Ciąg i granica/);
    await page.locator('#seq').selectOption('3');
    await page.locator('#n').evaluate(el=>{el.value='40';el.dispatchEvent(new Event('input',{bubbles:true}));});
    assert.match(await page.locator('#values').textContent(),/1000/);
    await page.locator('#step').click();
    assert.ok(await page.locator('#steps .step').count());
    await page.locator('#guided').click();
    for (const index of [0,1,2]) {
      await page.locator('[data-answer="'+index+'"]').click();
      await page.locator('#gn').click();
    }
    await page.locator('#ganswer').fill('2');
    await page.locator('#gform button[type=submit]').click();
    assert.match(await page.locator('#gbody').textContent(),/Wszystkie etapy poprawne/);
    await page.locator('#gsolo').click();
    await page.locator('#filter').selectOption('3');
    await page.locator('#generate').click();
    await page.locator('#ans').fill('niepoprawny');
    await page.locator('#answerForm button[type=submit]').click();
    assert.match(await page.locator('#feedback').textContent(),/Jeszcze nie/);
    await page.locator('#hint').click();
    assert.match(await page.locator('#assist').textContent(),/Wskazówka/);
    await page.locator('#reviewNav').click();
    assert.match(await page.locator('#view').textContent(),/tematów na dziś/);
    await page.locator('#methodNav').click();
    assert.equal(await page.locator('[data-method]').count(),6);
    await page.locator('#sheetNav').click();
    assert.equal(await page.locator('[data-sheet]').count(),8);
    await page.locator('#examNav').click();
    await page.locator('#start').click();
    assert.equal(await page.locator('input[id^=ex]').count(),6);
    await page.locator('#finish').click();
    assert.match(await page.locator('#view h2').textContent(),/0\/6/);
    await page.locator('#statsNav').click();
    assert.match(await page.locator('#view').textContent(),/1\/8 ćwiczeń krok po kroku/);
    assert.ok(await page.locator('#export').isVisible());
    await page.reload();
    await page.locator('#statsNav').click();
    assert.match(await page.locator('#view').textContent(),/1\/8 ćwiczeń krok po kroku/);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'horizontal overflow '+viewport.width);
    await page.close();
    console.log('PASS '+viewport.width+'×'+viewport.height);
  }
  assert.deepEqual(errors,[]);
} finally { await browser.close(); }
