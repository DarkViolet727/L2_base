function howManyTimes(time1, time2) {
    const start = new Date(time1);
    const end = new Date(time2);
    let count = 0;
    for (
        let t = new Date(start.getFullYear(), start.getMonth(), start.getDate(), start.getHours(), start.getMinutes(), 0);
        t < end;
        t.setMinutes(t.getMinutes() + 1)
    ) {
        const minute = t.getMinutes();
        const second = t.getSeconds();

        if (minute === 0) {
            const hour = t.getHours() % 12 || 12;
            for (let i = 0; i < hour; i++) {
                const strikeTime = new Date(t.getTime() + i * 1000);
                if (strikeTime >= start && strikeTime < end) {
                    count++;
                }
            }
        }
        if (minute === 30) {
            const strikeTime = new Date(t.getTime());
            if (strikeTime >= start && strikeTime < end) {
                count++;
            }
        }
    }

    return count;
}