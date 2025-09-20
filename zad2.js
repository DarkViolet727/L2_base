function ipv4Parser(ip, mask) {
  const ipOctets = ip.split('.').map(Number);
  const subnetOctets = mask.split('.').map(Number);

  const networkBlock = [];
  const hostIdentifier = [];

  for (let i = 0; i < 4; i++) {
    const netOctet = ipOctets[i] & subnetOctets[i];
    networkBlock.push(netOctet);

    const hostOctet = ipOctets[i] & (~subnetOctets[i] & 0xFF);
    hostIdentifier.push(hostOctet);
  }
  return [networkBlock.join('.'), hostIdentifier.join('.')];
}
