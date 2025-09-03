const ErrorRepository = require('../src/error-repository.js');

describe('ErrorRepository', () => {
    let repo;

    beforeEach(() => {
        repo = new ErrorRepository();
        repo.add(1, 'Error 1');
        repo.add(2, 'Error 2');
    });

    test('translate возвращает корректное сообщение для существующих кодов', () => {
        expect(repo.translate(1)).toBe('Error 1');
        expect(repo.translate(2)).toBe('Error 2');
    });

    test('translate возвращает "Unknown error" для отсутствующих кодов', () => {
        expect(repo.translate(3)).toBe('Unknown error');
    });
});
