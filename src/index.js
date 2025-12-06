
export function sortedByKey(obj, fog) {
    const result = [];

    for (const key in fog) {
        if (key in obj) {
            result.unshift({'key': key, value: obj[key]});
        };
    };

    const mod = [];
    for (const key in obj) {
        mod.push(key)
    };
    
    mod.sort();
    for (const key of mod) {
        result.unshift({'key': key, value: obj[key]});
    };

    return result
};

export function getAttacks({ special }) {
  return special.map(({ id, name, icon, description = 'Описание недоступно' }) => ({
    id,
    name,
    icon,
    description
  }));
};
