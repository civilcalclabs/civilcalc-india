
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');
const script = html.split('<script>')[1]
  .split('</script>')[0];
const formulas = script.split('let H=[]')[0];

const calculators = vm.runInNewContext(
  formulas + '\nC'
);

const cases = [
  ['Concrete volume', [5,4,0.15], '3 m³'],
  ['Steel weight', [12,100], '88.8889 kg'],
  ['Brickwork', [3,200,100,100], '1,500 bricks'],
  ['Excavation', [10,2,1.5], '30 m³'],
  ['Plaster mortar', [100,12], '1.2 m³'],
  ['Floor tiles', [20,500,500,10], '88 tiles'],
  ['Construction cost', [2250,2000], '45,00,000 INR'],
  ['Land conversion', [250],
    '2,250 sq ft\n209.0318 m²\n0.0517 acres'],
  ['Paint quantity', [100,2,10], '20 L'],
  ['Cement bags', [525,50], '11 bags'],
  ['Aggregate mass', [2,1500], '3,000 kg'],
  ['Backfill', [30,10], '20 m³'],
  ['Circular column volume', [1,2,1], '1.5708 m³'],
  ['Formwork area', [0.3,0.4,3], '4.2 m²'],
  ['Slope', [1,20], '5 %'],
  ['Square feet to square metres', [100], '9.2903 m²'],
  ['Acres to gajalu', [2], '9,680 gajalu'],
  ['Material cost', [100,50], '5,000 INR']
];

for (const [name, inputs, expected] of cases) {
  const calculator = calculators.find(c => c[0] === name);
  assert.ok(calculator, `Missing calculator: ${name}`);
  assert.equal(calculator[4](inputs), expected, name);
  console.log(`PASS: ${name}`);
}

console.log('All 18 calculator tests passed.');
