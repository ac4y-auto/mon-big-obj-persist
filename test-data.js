const buildingData = {
    name: 'Napfény Lakópark',
    address: '1234 Budapest, Fő utca 1.',
    floors: [
        {
            level: 1,
            apartments: [
                { number: '101' },
                { number: '102' },
            ]
        },
        {
            level: 2,
            apartments: [
                { number: '201' }
            ]
        }
    ]
};

module.exports = { buildingData };
