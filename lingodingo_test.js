(function(Scratch) {
  'use strict';

  class LingoDingoTest {
    getInfo() {
      return {
        id: 'lingodingotest',
        name: 'LingoDingo TEST',
        blocks: [
          {
            opcode: 'ping',
            blockType: Scratch.BlockType.REPORTER,
            text: 'test LingoDingo'
          }
        ]
      };
    }

    ping() {
      return 'OK LingoDingo';
    }
  }

  Scratch.extensions.register(new LingoDingoTest());
})(Scratch);