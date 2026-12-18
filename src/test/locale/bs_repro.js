var moment = require('../../moment');

exports['locale:bs'] = {
    'humanize duration': function (test) {
        moment.locale('bs');
        test.equal(moment.duration(1, 'h').humanize(), 'jedan sat', '1 hour');
        test.done();
    }
};
